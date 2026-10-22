import React, { createContext, useContext, useState, useMemo, useEffect } from 'react';
import {
  currentUser as defaultUser,
  allMembers,
  initialGroups,
  initialExpenses,
  sampleReceiptData,
  settlementOptimizationData,
  initialHistory
} from '../data/mockData';
import authApi, { authStorage } from '../services/authApi';

const AppContext = createContext(null);

export function AppProvider({ children }) {
  // User & Auth State
  const [user, setUser] = useState(defaultUser);
  const [isAuthenticated, setIsAuthenticated] = useState(true);

  // Restore authenticated session from backend on page refresh
  useEffect(() => {
    let isMounted = true;
    async function restoreSession() {
      const token = authStorage.getToken();
      if (!token) return;

      try {
        const response = await authApi.getMe();
        if (isMounted && response?.user) {
          setUser((prev) => ({
            ...prev,
            id: response.user.id,
            name: response.user.name,
            shortName: response.user.name.split(' ')[0],
            email: response.user.email,
            avatar: response.user.avatar_url || prev.avatar
          }));
          setIsAuthenticated(true);
        }
      } catch (err) {
        // Token invalid or expired: clear stale token gracefully
        authStorage.clearToken();
      }
    }

    restoreSession();
    return () => {
      isMounted = false;
    };
  }, []);

  // Onboarding State
  const [onboardingData, setOnboardingData] = useState({
    splitCategory: 'Trips & Vacations',
    currency: 'LKR',
    splitMode: 'Smart Itemized Split (Receipt OCR)',
    groupName: 'Weekend in Ella',
    groupCategory: 'Travel & Trip',
    members: ['Chinthani (You)', 'Kayoothini', 'Ashan', 'Daham']
  });

  // Groups State
  const [groups, setGroups] = useState(initialGroups);
  const [currentGroupId, setCurrentGroupId] = useState('weekend-in-ella');

  // Expenses State
  const [expenses, setExpenses] = useState(initialExpenses);

  // Receipt & OCR State
  const [receiptFile, setReceiptFile] = useState({
    name: sampleReceiptData.fileName,
    size: sampleReceiptData.fileSize,
    previewUrl: null,
    isSample: true
  });

  // OCR Review & Correction State
  const [rawOcrData, setRawOcrData] = useState({
    merchant: sampleReceiptData.merchant,
    date: sampleReceiptData.date,
    items: [...sampleReceiptData.rawItems],
    subtotal: sampleReceiptData.rawSubtotal,
    discount: sampleReceiptData.rawDiscount,
    tax: sampleReceiptData.rawTax,
    total: sampleReceiptData.rawTotal,
    notes: sampleReceiptData.rawDiscrepancyNotes
  });

  const [correctedItems, setCorrectedItems] = useState([...sampleReceiptData.correctedItems]);
  const [taxAmount, setTaxAmount] = useState(1000);

  // Item Assignment to Group Members
  // Default assignments: Pizza -> Chinthani, Kayoothini; Ginger Beer -> Ashan, Daham, etc.
  const [itemAssignments, setItemAssignments] = useState({
    'item_1': ['usr_chinthani', 'usr_kayoothini'],
    'item_2': ['usr_ashan', 'usr_daham'],
    'item_3': ['usr_ashan', 'usr_kayoothini'],
    'item_4': ['usr_chinthani', 'usr_daham'],
    'item_6': ['usr_ashan']
  });

  // Settlements & Balances State
  const [settlements, setSettlements] = useState(settlementOptimizationData.afterTransfers);
  const [activeSettlementTarget, setActiveSettlementTarget] = useState(settlementOptimizationData.afterTransfers[0]);
  const [recentSettlementReceipt, setRecentSettlementReceipt] = useState(null);

  // History State
  const [history, setHistory] = useState(initialHistory);

  // Derived Active Group
  const activeGroup = useMemo(() => {
    return groups.find(g => g.id === currentGroupId) || groups[0];
  }, [groups, currentGroupId]);

  // Derived Split Calculations
  const calculatedSplit = useMemo(() => {
    const membersList = allMembers.filter(m => activeGroup.members.includes(m.id));
    const memberTotals = {};
    membersList.forEach(m => {
      memberTotals[m.id] = {
        member: m,
        itemShare: 0,
        taxShare: 0,
        total: 0,
        items: []
      };
    });

    let itemsSubtotal = 0;

    correctedItems.forEach(item => {
      itemsSubtotal += item.price;
      const assigned = itemAssignments[item.id] || [];
      if (assigned.length > 0) {
        const perPerson = Math.round(item.price / assigned.length);
        assigned.forEach(mId => {
          if (memberTotals[mId]) {
            memberTotals[mId].itemShare += perPerson;
            memberTotals[mId].items.push({
              name: item.name,
              share: perPerson
            });
          }
        });
      }
    });

    // Proportional or equal tax distribution
    const activeMemberCount = membersList.length;
    const perPersonTax = activeMemberCount > 0 ? Math.round(taxAmount / activeMemberCount) : 0;

    membersList.forEach(m => {
      memberTotals[m.id].taxShare = perPersonTax;
      memberTotals[m.id].total = memberTotals[m.id].itemShare + perPersonTax;
    });

    const grandTotal = itemsSubtotal + taxAmount;

    return {
      itemsSubtotal,
      taxAmount,
      grandTotal,
      memberTotals: Object.values(memberTotals)
    };
  }, [correctedItems, itemAssignments, taxAmount, activeGroup]);

  // Action Handlers
  const addGroup = (newGroup) => {
    const id = newGroup.name.toLowerCase().replace(/[^a-z0-9]+/g, '-');
    const groupWithDefaults = {
      id,
      name: newGroup.name,
      category: newGroup.category || 'Trip',
      currency: 'LKR',
      createdDate: 'Just now',
      membersCount: newGroup.members.length,
      members: newGroup.members.map(m => m.id || m),
      totalExpense: 0,
      yourPaid: 0,
      yourShare: 0,
      yourNetBalance: 0,
      coverImage: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800&auto=format&fit=crop&q=80',
      description: newGroup.description || 'Shared expense group'
    };
    setGroups(prev => [groupWithDefaults, ...prev]);
    setCurrentGroupId(id);

    // Log history
    addHistoryItem({
      type: 'group_created',
      title: `Group Created: "${newGroup.name}"`,
      description: `Created with ${newGroup.members.length} members`,
      amount: null,
      currency: 'LKR',
      date: 'Just now',
      category: 'Group Setup',
      status: 'Active',
      badgeType: 'indigo',
      reference: `GRP-${Math.floor(1000 + Math.random() * 9000)}`
    });

    return id;
  };

  const addExpense = (newExpense) => {
    const id = `exp_${Date.now()}`;
    const expenseWithDefaults = {
      id,
      currency: 'LKR',
      date: 'Today',
      status: 'Active',
      ...newExpense
    };
    setExpenses(prev => [expenseWithDefaults, ...prev]);

    // Update group total
    setGroups(prev => prev.map(g => {
      if (g.id === (newExpense.groupId || currentGroupId)) {
        return {
          ...g,
          totalExpense: g.totalExpense + Number(newExpense.amount || 0)
        };
      }
      return g;
    }));

    // Log history
    addHistoryItem({
      type: 'expense_added',
      title: `Expense Added: ${newExpense.title}`,
      description: `${newExpense.paidByName || 'Chinthani'} paid LKR ${Number(newExpense.amount).toLocaleString()}`,
      amount: Number(newExpense.amount),
      currency: 'LKR',
      date: 'Just now',
      category: newExpense.category || 'General',
      status: 'Active',
      badgeType: 'amber',
      reference: `EXP-${Math.floor(1000 + Math.random() * 9000)}`
    });

    return id;
  };

  const recordSettlement = (settlementRecord) => {
    const ref = `STL-2026-${Math.floor(1000 + Math.random() * 9000)}`;
    const completedRecord = {
      ...settlementRecord,
      reference: ref,
      timestamp: 'Just now',
      date: '18 Oct 2026'
    };

    setRecentSettlementReceipt(completedRecord);

    // Mark transfer as settled in list
    setSettlements(prev => prev.map(item => {
      if (item.id === settlementRecord.id) {
        return { ...item, status: 'Settled' };
      }
      return item;
    }));

    // Append to history
    addHistoryItem({
      type: 'settlement',
      title: 'Settlement Recorded',
      description: `${settlementRecord.from} paid ${settlementRecord.to} LKR ${Number(settlementRecord.amount).toLocaleString()}`,
      amount: Number(settlementRecord.amount),
      currency: 'LKR',
      date: 'Just now',
      category: settlementRecord.method || 'Bank Transfer',
      status: 'Settled',
      badgeType: 'success',
      reference: ref
    });

    return completedRecord;
  };

  const addHistoryItem = (item) => {
    setHistory(prev => [{
      id: `hist_${Date.now()}_${Math.random()}`,
      ...item
    }, ...prev]);
  };

  const toggleItemMember = (itemId, memberId) => {
    setItemAssignments(prev => {
      const current = prev[itemId] || [];
      const updated = current.includes(memberId)
        ? current.filter(id => id !== memberId)
        : [...current, memberId];
      return { ...prev, [itemId]: updated };
    });
  };

  const value = {
    user,
    setUser,
    isAuthenticated,
    setIsAuthenticated,
    onboardingData,
    setOnboardingData,
    groups,
    currentGroupId,
    setCurrentGroupId,
    activeGroup,
    addGroup,
    expenses,
    addExpense,
    allMembers,
    receiptFile,
    setReceiptFile,
    rawOcrData,
    setRawOcrData,
    correctedItems,
    setCorrectedItems,
    taxAmount,
    setTaxAmount,
    itemAssignments,
    toggleItemMember,
    calculatedSplit,
    settlements,
    setSettlements,
    activeSettlementTarget,
    setActiveSettlementTarget,
    recentSettlementReceipt,
    recordSettlement,
    history,
    addHistoryItem
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}
