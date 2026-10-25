// Realistic Mock Data for SmartSplit Application
// All currencies strictly in LKR (Sri Lankan Rupee)

export const currentUser = {
  id: 'usr_chinthani',
  name: 'Chinthani Munasinghe',
  shortName: 'Chinthani',
  email: 'chinthani@smartsplit.lk',
  avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
  defaultCurrency: 'LKR',
  notificationCount: 2
};

export const allMembers = [
  { id: 'usr_chinthani', name: 'Chinthani Munasinghe', shortName: 'Chinthani', isCurrentUser: true, phone: '+94 77 123 4567', bank: 'Commercial Bank (8001928374)', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80', initial: 'C' },
  { id: 'usr_kayoothini', name: 'Kayoothini Sivanantham', shortName: 'Kayoothini', isCurrentUser: false, phone: '+94 71 987 6543', bank: 'Commercial Bank (8002441920)', avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&auto=format&fit=crop&q=80', initial: 'K' },
  { id: 'usr_ashan', name: 'Ashan Perera', shortName: 'Ashan', isCurrentUser: false, phone: '+94 76 555 4321', bank: 'Sampath Bank (1002391029)', avatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=150&auto=format&fit=crop&q=80', initial: 'A' },
  { id: 'usr_daham', name: 'Daham Bandara', shortName: 'Daham', isCurrentUser: false, phone: '+94 70 888 1234', bank: 'Bank of Ceylon (7019283741)', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80', initial: 'D' },
  { id: 'usr_senith', name: 'Senith Wickrama', shortName: 'Senith', isCurrentUser: false, phone: '+94 77 333 9988', bank: 'HNB (9018273645)', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80', initial: 'S' },
  { id: 'usr_dhanushan', name: 'Dhanushan Raj', shortName: 'Dhanushan', isCurrentUser: false, phone: '+94 75 444 8822', bank: 'Commercial Bank (8003928172)', avatar: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=150&auto=format&fit=crop&q=80', initial: 'D' }
];

export const initialGroups = [
  {
    id: 'weekend-in-ella',
    name: 'Weekend in Ella',
    category: 'Travel & Trip',
    currency: 'LKR',
    createdDate: '15 Oct 2026',
    membersCount: 4,
    members: ['usr_chinthani', 'usr_kayoothini', 'usr_ashan', 'usr_daham'],
    totalExpense: 42500,
    yourPaid: 42500,
    yourShare: 35000,
    yourNetBalance: 7500,
    coverImage: 'https://images.unsplash.com/photo-1586861635167-e5223aadc9fe?w=800&auto=format&fit=crop&q=80',
    description: 'Scenic hiking, Nine Arch Bridge, and cabin retreat in Ella hill country.'
  },
  {
    id: 'apartment-expenses',
    name: 'Apartment 4B Colombo',
    category: 'Rent & Living',
    currency: 'LKR',
    createdDate: '01 Oct 2026',
    membersCount: 3,
    members: ['usr_chinthani', 'usr_kayoothini', 'usr_senith'],
    totalExpense: 95000,
    yourPaid: 30000,
    yourShare: 32000,
    yourNetBalance: -2000,
    coverImage: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800&auto=format&fit=crop&q=80',
    description: 'Monthly electricity, fiber broadband, maintenance and utilities.'
  }
];

export const initialExpenses = [
  {
    id: 'exp_ceylon_bites',
    title: 'Dinner at Ceylon Bites',
    groupId: 'weekend-in-ella',
    groupName: 'Weekend in Ella',
    amount: 11000,
    currency: 'LKR',
    paidById: 'usr_chinthani',
    paidByName: 'Chinthani Munasinghe',
    category: 'Food & Dining',
    date: '18 Oct 2026',
    paymentMethod: 'Credit Card',
    hasReceipt: true,
    receiptFileName: 'ceylon-bites-08oct.jpg',
    status: '2 payments outstanding',
    itemsCount: 5,
    splits: [
      { memberId: 'usr_chinthani', name: 'Chinthani', amount: 4050, isPaid: true },
      { memberId: 'usr_kayoothini', name: 'Kayoothini', amount: 3750, isPaid: false },
      { memberId: 'usr_ashan', name: 'Ashan', amount: 3200, isPaid: false }
    ],
    notes: 'Dinner after Little Adam\'s Peak sunset hike.'
  },
  {
    id: 'exp_ella_train',
    title: 'Ella Scenic Train Tickets',
    groupId: 'weekend-in-ella',
    groupName: 'Weekend in Ella',
    amount: 16000,
    currency: 'LKR',
    paidById: 'usr_ashan',
    paidByName: 'Ashan Perera',
    category: 'Transportation',
    date: '17 Oct 2026',
    paymentMethod: 'Bank Transfer',
    hasReceipt: true,
    receiptFileName: 'sri-lanka-railways-tickets.pdf',
    status: 'Settled',
    itemsCount: 4,
    splits: [
      { memberId: 'usr_chinthani', name: 'Chinthani', amount: 4000, isPaid: true },
      { memberId: 'usr_kayoothini', name: 'Kayoothini', amount: 4000, isPaid: true },
      { memberId: 'usr_ashan', name: 'Ashan', amount: 4000, isPaid: true },
      { memberId: 'usr_daham', name: 'Daham', amount: 4000, isPaid: true }
    ],
    notes: 'Kandy to Ella 1st class reserved observation car.'
  },
  {
    id: 'exp_tuktuk_nine_arch',
    title: 'Nine Arch Bridge TukTuk Hire',
    groupId: 'weekend-in-ella',
    groupName: 'Weekend in Ella',
    amount: 3500,
    currency: 'LKR',
    paidById: 'usr_daham',
    paidByName: 'Daham Bandara',
    category: 'Transportation',
    date: '17 Oct 2026',
    paymentMethod: 'Cash',
    hasReceipt: false,
    status: 'Settled',
    itemsCount: 1,
    splits: [
      { memberId: 'usr_chinthani', name: 'Chinthani', amount: 875, isPaid: true },
      { memberId: 'usr_kayoothini', name: 'Kayoothini', amount: 875, isPaid: true },
      { memberId: 'usr_ashan', name: 'Ashan', amount: 875, isPaid: true },
      { memberId: 'usr_daham', name: 'Daham', amount: 875, isPaid: true }
    ],
    notes: 'Return transfer to Demodara Nine Arch Bridge.'
  },
  {
    id: 'exp_cabin_groceries',
    title: 'Cabin Grocery & BBQ Supplies',
    groupId: 'weekend-in-ella',
    groupName: 'Weekend in Ella',
    amount: 12500,
    currency: 'LKR',
    paidById: 'usr_kayoothini',
    paidByName: 'Kayoothini Sivanantham',
    category: 'Groceries',
    date: '16 Oct 2026',
    paymentMethod: 'Debit Card',
    hasReceipt: true,
    receiptFileName: 'cargills-foodcity-ella.jpg',
    status: 'Settled',
    itemsCount: 8,
    splits: [
      { memberId: 'usr_chinthani', name: 'Chinthani', amount: 3125, isPaid: true },
      { memberId: 'usr_kayoothini', name: 'Kayoothini', amount: 3125, isPaid: true },
      { memberId: 'usr_ashan', name: 'Ashan', amount: 3125, isPaid: true },
      { memberId: 'usr_daham', name: 'Daham', amount: 3125, isPaid: true }
    ],
    notes: 'Cargills Food City Ella town.'
  }
];

export const sampleReceiptData = {
  fileName: 'ceylon-bites-08oct.jpg',
  fileSize: '1.8 MB',
  merchant: 'Ceylon Bites - Ella Resto',
  address: 'Passara Road, Ella, Uva Province, Sri Lanka',
  phone: '+94 57 222 8991',
  date: '18 Oct 2026',
  time: '20:42 PM',
  currency: 'LKR',
  confidenceScore: '99.4%',
  
  // Raw OCR Items as initially detected
  rawItems: [
    { id: 'item_1', name: 'Margherita Pizza', qty: 1, price: 1800, confidence: 99 },
    { id: 'item_2', name: 'Ginger Beer (2x)', qty: 2, price: 900, confidence: 98 },
    { id: 'item_3', name: 'Pasta Carbonara', qty: 1, price: 2600, confidence: 97 },
    { id: 'item_4', name: 'Grilled Chicken Platter', qty: 1, price: 3250, confidence: 96 },
    { id: 'item_5', name: 'Promo Discount Code', qty: 1, price: -500, confidence: 78, isFalseDiscount: true }
  ],
  rawSubtotal: 10000,
  rawDiscount: -500,
  rawTax: 1000,
  rawTotal: 10500,
  rawDiscrepancyNotes: [
    'False discount detected on line 5 (water mark misread as promo code -500).',
    'Handwritten dessert order on bottom margin was not parsed in initial scan.'
  ],

  // Corrected Items after Review Step
  correctedItems: [
    { id: 'item_1', name: 'Margherita Pizza', qty: 1, price: 1800, assignedTo: ['usr_chinthani', 'usr_kayoothini'] },
    { id: 'item_2', name: 'Ginger Beer (2x)', qty: 2, price: 900, assignedTo: ['usr_ashan', 'usr_daham'] },
    { id: 'item_3', name: 'Pasta Carbonara', qty: 1, price: 2600, assignedTo: ['usr_ashan', 'usr_kayoothini'] },
    { id: 'item_4', name: 'Grilled Chicken Platter', qty: 1, price: 3250, assignedTo: ['usr_chinthani', 'usr_daham'] },
    { id: 'item_6', name: 'Chocolate Lava Cake', qty: 1, price: 1450, assignedTo: ['usr_ashan'] }
  ],
  correctedSubtotal: 10000,
  correctedTax: 1000,
  correctedTotal: 11000
};

export const settlementOptimizationData = {
  groupName: 'Weekend in Ella',
  originalDebtsCount: 7,
  simplifiedPaymentsCount: 3,
  originalTotalVolume: 21800,
  simplifiedTotalVolume: 7500,
  savingsPercent: 66,
  
  // Before optimization: Messy web of 7 transactions
  beforeDebts: [
    { id: 'bd_1', from: 'Ashan', to: 'Chinthani', amount: 4200, note: 'Villa share remainder' },
    { id: 'bd_2', from: 'Kayoothini', to: 'Chinthani', amount: 3750, note: 'Dinner split' },
    { id: 'bd_3', from: 'Chinthani', to: 'Daham', amount: 2850, note: 'Cabin supplies' },
    { id: 'bd_4', from: 'Daham', to: 'Ashan', amount: 1500, note: 'Train ticket balance' },
    { id: 'bd_5', from: 'Kayoothini', to: 'Daham', amount: 800, note: 'TukTuk hire' },
    { id: 'bd_6', from: 'Ashan', to: 'Daham', amount: 2100, note: 'Fuel & toll' },
    { id: 'bd_7', from: 'Daham', to: 'Chinthani', amount: 6600, note: 'Sightseeing tour' }
  ],
  beforeTransfers: [
    { from: 'Ashan', to: 'Chinthani', amount: 4200 },
    { from: 'Kayoothini', to: 'Chinthani', amount: 3750 },
    { from: 'Chinthani', to: 'Daham', amount: 2850 },
    { from: 'Daham', to: 'Ashan', amount: 1500 },
    { from: 'Kayoothini', to: 'Daham', amount: 800 },
    { from: 'Ashan', to: 'Daham', amount: 2100 },
    { from: 'Daham', to: 'Chinthani', amount: 6600 }
  ],
  
  // After optimization: 3 clean, direct payments
  afterTransfers: [
    {
      id: 'tf_1',
      from: 'Chinthani',
      fromId: 'usr_chinthani',
      to: 'Kayoothini',
      toId: 'usr_kayoothini',
      amount: 2500,
      currency: 'LKR',
      method: 'Bank Transfer',
      note: 'Optimized net settlement',
      status: 'Ready to Settle'
    },
    {
      id: 'tf_2',
      from: 'Daham',
      fromId: 'usr_daham',
      to: 'Ashan',
      toId: 'usr_ashan',
      amount: 3775,
      currency: 'LKR',
      method: 'Bank Transfer',
      note: 'Direct clearance',
      status: 'Ready to Settle'
    },
    {
      id: 'tf_3',
      from: 'Kayoothini',
      fromId: 'usr_kayoothini',
      to: 'Ashan',
      toId: 'usr_ashan',
      amount: 1950,
      currency: 'LKR',
      method: 'Bank Transfer',
      note: 'Final group balance',
      status: 'Ready to Settle'
    }
  ]
};

export const userTotalBalances = {
  owedToYou: 7500,
  youOwe: 2850,
  netBalance: 4650,
  currency: 'LKR'
};


export const initialHistory = [
  {
    id: 'hist_1',
    type: 'settlement',
    title: 'Settlement Recorded',
    description: 'Chinthani recorded settlement with Kayoothini Sivanantham',
    amount: 2500,
    currency: 'LKR',
    date: 'Just now',
    category: 'Bank Transfer',
    status: 'Settled',
    badgeType: 'success',
    reference: 'STL-2026-8924'
  },
  {
    id: 'hist_2',
    type: 'ocr_corrected',
    title: 'Receipt Scanned & Corrected',
    description: 'Ceylon Bites - Ella Resto: Added Lava Cake (LKR 1,450), removed false discount',
    amount: 11000,
    currency: 'LKR',
    date: 'Today, 09:15 AM',
    category: 'Smart OCR',
    status: 'Verified',
    badgeType: 'indigo',
    reference: 'OCR-8821'
  },
  {
    id: 'hist_3',
    type: 'expense_added',
    title: 'Expense Added: Dinner at Ceylon Bites',
    description: 'Chinthani paid LKR 11,000 for 4 members',
    amount: 11000,
    currency: 'LKR',
    date: 'Today, 08:42 AM',
    category: 'Food & Dining',
    status: 'Active',
    badgeType: 'amber',
    reference: 'EXP-4910'
  },
  {
    id: 'hist_4',
    type: 'expense_added',
    title: 'Expense Added: Ella Train Tickets',
    description: 'Ashan paid LKR 16,000 for 4 members',
    amount: 16000,
    currency: 'LKR',
    date: '17 Oct 2026',
    category: 'Transportation',
    status: 'Settled',
    badgeType: 'success',
    reference: 'EXP-4902'
  },
  {
    id: 'hist_5',
    type: 'expense_added',
    title: 'Expense Added: Nine Arch Bridge TukTuk',
    description: 'Daham paid LKR 3,500 for 4 members',
    amount: 3500,
    currency: 'LKR',
    date: '17 Oct 2026',
    category: 'Transportation',
    status: 'Settled',
    badgeType: 'success',
    reference: 'EXP-4899'
  },
  {
    id: 'hist_6',
    type: 'group_created',
    title: 'Group Created: "Weekend in Ella"',
    description: 'Chinthani created group with 4 members (Chinthani, Kayoothini, Ashan, Daham)',
    amount: null,
    currency: 'LKR',
    date: '15 Oct 2026',
    category: 'Group Setup',
    status: 'Initialized',
    badgeType: 'indigo',
    reference: 'GRP-1044'
  }
];

// ========================================================
// CENTRALIZED DASHBOARD DATA (FIGMA SOURCE OF TRUTH)
// ========================================================

export const dashboardMetrics = [
  {
    id: 'you_owe',
    label: 'YOU OWE',
    amountFormatted: '-LKR 2,850',
    colorClass: 'text-[#DC2626]',
    subtext: '2 outstanding payments',
    iconType: 'arrow-up-right'
  },
  {
    id: 'youre_owed',
    label: "YOU'RE OWED",
    amountFormatted: '+LKR 7,500',
    colorClass: 'text-[#0A854C]',
    subtext: '3 people owe you',
    iconType: 'arrow-down-left'
  },
  {
    id: 'net_balance',
    label: 'NET BALANCE',
    amountFormatted: '+LKR 4,650',
    colorClass: 'text-[#0A854C]',
    subtext: 'Across all your groups',
    iconType: 'none'
  },
  {
    id: 'active_groups',
    label: 'ACTIVE GROUPS',
    amountFormatted: '5',
    colorClass: 'text-slate-900',
    subtext: 'Shared moments, organized',
    iconType: 'none'
  }
];

export const spendingOverviewData = {
  totalAmountFormatted: 'LKR 30,250',
  periodLabel: 'Your allocated spending · October 2026',
  badgeLabel: 'This month',
  caption: 'Date range · LKR · includes your share, not the entire group spend',
  bars: [
    { range: '1–5', label: 'LKR 4,500', heightClass: 'h-[40%]', isPeak: false },
    { range: '6–10', label: 'LKR 7,500', heightClass: 'h-[68%]', isPeak: false },
    { range: '11–15', label: 'LKR 3,500', heightClass: 'h-[32%]', isPeak: false },
    { range: '16–20', label: 'LKR 9,000', heightClass: 'h-[92%]', isPeak: true },
    { range: '21–25', label: 'LKR 5,750', heightClass: 'h-[54%]', isPeak: false },
    { range: '26–31', label: '—', heightClass: 'h-[4%]', isPeak: false }
  ]
};

export const dashboardGroups = [
  {
    id: 'weekend-in-ella',
    name: 'Weekend in Ella',
    membersCount: 4,
    totalFormatted: 'LKR 125,450',
    image: 'https://images.unsplash.com/photo-1586861635167-e5223aadc9fe?w=800&auto=format&fit=crop&q=80',
    alt: 'Weekend in Ella tea hills',
    badgeType: 'owed',
    badgeText: 'Owed +LKR 7,500',
    link: '/groups/weekend-in-ella'
  },
  {
    id: 'apartment-expenses',
    name: 'Apartment Expenses',
    membersCount: 3,
    totalFormatted: 'LKR 42,600',
    image: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800&auto=format&fit=crop&q=80',
    alt: 'Apartment interior living room',
    badgeType: 'owe',
    badgeText: 'Owe -LKR 1,850',
    link: '/groups/apartment-expenses'
  }
];

export const dashboardRecentActivity = [
  {
    id: 'act_1',
    initial: 'K',
    title: 'Kayoothini settled LKR 2,500',
    timeSubtitle: 'Weekend in Ella · 12 minutes ago',
    type: 'paid',
    rightContent: '✓ Paid'
  },
  {
    id: 'act_2',
    initial: 'C',
    title: 'You added Ceylon Bites',
    timeSubtitle: 'Item split · 38 minutes ago',
    type: 'amount',
    rightContent: 'LKR 12,000'
  },
  {
    id: 'act_3',
    initial: 'A',
    title: 'Ashan uploaded a receipt',
    timeSubtitle: 'Ella Cafe · 2 hours ago',
    type: 'none',
    rightContent: null
  }
];

export const dashboardOutstandingBalances = [
  {
    id: 'bal_1',
    initial: 'K',
    title: 'You → Kayoothini',
    subtitle: 'Weekend in Ella · Pay',
    amountFormatted: 'LKR 2,500',
    colorClass: 'text-[#DC2626]'
  },
  {
    id: 'bal_2',
    initial: 'A',
    title: 'Ashan → You',
    subtitle: 'Weekend in Ella · Receive',
    amountFormatted: 'LKR 1,250',
    colorClass: 'text-[#0A854C]'
  },
  {
    id: 'bal_3',
    initial: 'D',
    title: 'Dhanushan → You',
    subtitle: 'University Trip · Receive',
    amountFormatted: 'LKR 3,750',
    colorClass: 'text-[#0A854C]'
  }
];

export const dashboardRecentExpenses = [
  {
    id: 'exp_1',
    title: 'Ceylon Bites',
    subtitle: 'Weekend in Ella · Chinthani paid · 08 Oct 2026',
    amountFormatted: 'LKR 12,000'
  },
  {
    id: 'exp_2',
    title: 'Highland Hotel',
    subtitle: 'Weekend in Ella · Chinthani paid · 07 Oct 2026',
    amountFormatted: 'LKR 24,500'
  },
  {
    id: 'exp_3',
    title: 'City Super',
    subtitle: 'Apartment Expenses · Rashika paid · 06 Oct 2026',
    amountFormatted: 'LKR 6,420'
  }
];

// ========================================================
// CENTRALIZED GROUPS DATA (FIGMA SOURCE OF TRUTH)
// ========================================================

export const allGroupsList = [
  {
    id: 'weekend-in-ella',
    name: 'Weekend in Ella',
    membersCount: 4,
    activitySubtitle: 'Today · Kayoothini added dinner',
    totalSpending: 'LKR 125,450',
    badgeType: 'owed',
    badgeText: 'Owed +LKR 7,500',
    memberAvatars: ['C', 'K', 'A', 'D'],
    image: 'https://images.unsplash.com/photo-1586861635167-e5223aadc9fe?w=800&auto=format&fit=crop&q=80',
    description: 'A weekend of tea trails, good food and shared memories.',
    category: 'Travel'
  },
  {
    id: 'apartment-expenses',
    name: 'Apartment Expenses',
    membersCount: 3,
    activitySubtitle: 'Yesterday · City Super groceries',
    totalSpending: 'LKR 42,600',
    badgeType: 'owe',
    badgeText: 'Owe -LKR 1,850',
    memberAvatars: ['C', 'R', 'A'],
    image: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800&auto=format&fit=crop&q=80',
    description: 'Rent, fiber wifi, utilities, and domestic supplies for 4B Colombo.',
    category: 'Home & Living'
  },
  {
    id: 'birthday-dinner',
    name: 'Birthday Dinner',
    membersCount: 6,
    activitySubtitle: '07 Oct · All payments recorded',
    totalSpending: 'LKR 12,600',
    badgeType: 'settled',
    badgeText: 'Settled',
    memberAvatars: ['C', 'K', 'A', 'D'],
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&auto=format&fit=crop&q=80',
    description: 'Birthday celebration banquet at Park Street Mews.',
    category: 'Dining & Outing'
  },
  {
    id: 'university-trip',
    name: 'University Trip',
    membersCount: 8,
    activitySubtitle: '06 Oct · Senith added transport',
    totalSpending: 'LKR 35,800',
    badgeType: 'owe',
    badgeText: 'Owe -LKR 4,500',
    memberAvatars: ['C', 'K', 'S', 'D'],
    image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=800&auto=format&fit=crop&q=80',
    description: 'Annual faculty field visit and scenic hill trip.',
    category: 'Travel'
  }
];

export const groupOverviewStats = {
  totalSpent: 'LKR 125,450',
  totalSpentSub: 'All group expenses',
  yourBalance: '+LKR 7,500',
  yourBalanceSub: 'Outstanding · net owed to you',
  youPaid: 'LKR 42,500',
  youPaidSub: 'Gross payments for the group',
  youOweShare: 'LKR 35,000',
  youOweShareSub: 'Your allocated share, not debt'
};

export const groupRecentExpensesList = [
  {
    id: 'gexp_1',
    title: 'Hotel · Chinthani paid',
    description: 'Highland Hotel · You owe LKR 6,125 allocated share',
    amountFormatted: 'LKR 24,500'
  },
  {
    id: 'gexp_2',
    title: 'Dinner · Kayoothini paid',
    description: 'Ceylon Bites · You owe LKR 2,187.50 allocated share',
    amountFormatted: 'LKR 8,750'
  },
  {
    id: 'gexp_3',
    title: 'Taxi · Ashan paid',
    description: 'Transport · You owe LKR 712.50 allocated share',
    amountFormatted: 'LKR 2,850'
  }
];

export const groupMembersData = [
  {
    id: 'usr_chinthani',
    name: 'Chinthani',
    email: 'chinthani@example.com',
    role: 'Admin',
    balanceFormatted: '+LKR 7,500',
    isPositive: true,
    initial: 'C'
  },
  {
    id: 'usr_kayoothini',
    name: 'Kayoothini',
    email: 'kayoothini@example.com',
    role: 'Member',
    balanceFormatted: '-LKR 2,500',
    isPositive: false,
    initial: 'K'
  },
  {
    id: 'usr_ashan',
    name: 'Ashan',
    email: 'ashan@example.com',
    role: 'Member',
    balanceFormatted: '+LKR 1,250',
    isPositive: true,
    initial: 'A'
  },
  {
    id: 'usr_daham',
    name: 'Daham',
    email: 'daham@example.com',
    role: 'Member',
    balanceFormatted: '-LKR 6,250',
    isPositive: false,
    initial: 'D'
  }
];

// ========================================================
// CENTRALIZED EXPENSES DATA (FIGMA SOURCE OF TRUTH)
// ========================================================

export const addExpenseMockData = {
  expenseName: 'Dinner at Ceylon Bites',
  groupName: 'Weekend in Ella',
  totalAmount: 9000,
  formattedAmount: 'LKR 9,000.00',
  currency: 'LKR',
  paidBy: 'Chinthani · You',
  date: '08 Oct 2026',
  category: 'Food & drinks',
  notes: 'Dinner after the tea trail. Split equally between three.',
  
  // Equal split default
  equalParticipants: [
    { name: 'Chinthani', label: 'Included · 1 equal share', amountFormatted: 'LKR 3,000.00', initial: 'C' },
    { name: 'Kayoothini', label: 'Included · 1 equal share', amountFormatted: 'LKR 3,000.00', initial: 'K' },
    { name: 'Ashan', label: 'Included · 1 equal share', amountFormatted: 'LKR 3,000.00', initial: 'A' }
  ],

  // Exact amount splits
  exactParticipants: [
    { name: 'Chinthani', amountFormatted: 'LKR 3,750.00', initial: 'C' },
    { name: 'Kayoothini', amountFormatted: 'LKR 3,000.00', initial: 'K' },
    { name: 'Ashan', amountFormatted: 'LKR 2,250.00', initial: 'A' }
  ],

  // Items split
  itemsParticipants: [
    { name: 'Chinthani', itemSummary: 'Kottu + Pizza → LKR 3,750.00', initial: 'C' },
    { name: 'Kayoothini', itemSummary: 'Pizza + sides → LKR 3,000.00', initial: 'K' },
    { name: 'Ashan', itemSummary: 'Salad + drinks → LKR 2,250.00', initial: 'A' }
  ],

  // Live split summary
  liveSplit: {
    totalFormatted: 'LKR 9,000.00',
    summarySub: 'Chinthani paid · 3 people share',
    shares: [
      { label: "Chinthani's own share", amountFormatted: 'LKR 3,000.00' },
      { label: 'Kayoothini → Chinthani', amountFormatted: 'LKR 3,000.00' },
      { label: 'Ashan → Chinthani', amountFormatted: 'LKR 3,000.00' }
    ],
    footnote: "Daham belongs to the group but isn't included in this expense."
  }
};

export const expenseDetailsMockData = {
  id: 'exp_ceylon_bites',
  title: 'Ceylon Bites',
  subtitle: 'Weekend in Ella · 08 Oct 2026 · Food & drinks',
  totalAmountFormatted: 'LKR 12,000.00',
  status: 'Unsettled',
  payerText: 'Chinthani paid',
  payerSubtext: '08 Oct 2026 · LKR · Item-based split',
  reviewedNote: 'Reviewed receipt: Draft LKR 11,500.00 → corrected LKR 12,000.00. Added a missing LKR 1,450.00 dessert and removed the spurious -LKR 500.00 discount.',
  
  items: [
    { name: 'Chicken Kottu', assignedTo: 'Chinthani', amount: 'LKR 1,250.00' },
    { name: 'French Fries', assignedTo: 'Chinthani LKR 200.00 · Kayoothini LKR 600.00', amount: 'LKR 800.00' },
    { name: 'Pizza', assignedTo: 'Chinthani + Kayoothini · LKR 1,800.00 each', amount: 'LKR 3,600.00' },
    { name: 'Coke', assignedTo: 'Ashan', amount: 'LKR 450.00' },
    { name: 'Salad', assignedTo: 'Kayoothini LKR 700.00 · Ashan LKR 500.00', amount: 'LKR 1,200.00' },
    { name: 'Coffee', assignedTo: 'Ashan', amount: 'LKR 1,250.00' },
    { name: 'Chocolate Dessert', assignedTo: 'Ashan · Added during review', amount: 'LKR 1,450.00' }
  ],

  activity: [
    { title: 'Chinthani added the expense', time: 'Today · 6:42 PM' },
    { title: 'Chinthani corrected the receipt', time: 'Today · 6:48 PM · All changes retained' }
  ],

  memberShares: [
    {
      initial: 'C',
      title: 'Chinthani · Paid LKR 12,000.00',
      breakdown: 'Items LKR 3,250.00 + Tax LKR 400.00 + Tip LKR 400.00',
      totalFormatted: 'LKR 4,050.00'
    },
    {
      initial: 'K',
      title: 'Kayoothini → Chinthani',
      breakdown: 'Items LKR 3,100.00 + Tax LKR 350.00 + Tip LKR 300.00',
      totalFormatted: 'LKR 3,750.00'
    },
    {
      initial: 'A',
      title: 'Ashan → Chinthani',
      breakdown: 'Items LKR 3,650.00 + Tax LKR 250.00 + Tip LKR 300.00',
      totalFormatted: 'LKR 4,200.00'
    }
  ],

  calculationDetails: 'Custom tax allocation totals LKR 1,000.00. Tip allocation totals LKR 1,000.00. Member totals sum to LKR 12,000.00; no rounding adjustment required.',

  settlements: [
    { title: 'Kayoothini owes Chinthani', amount: 'LKR 3,750.00' },
    { title: 'Ashan owes Chinthani', amount: 'LKR 4,200.00' }
  ],

  receiptPaper: {
    merchant: 'CEYLON BITES',
    locationDate: 'ELLA · 08 OCT 2026 · RECEIPT #0842',
    lineItems: [
      { name: 'Chicken Kottu', price: 'LKR 1,250.00' },
      { name: 'French Fries', price: 'LKR 800.00' },
      { name: 'Pizza', price: 'LKR 3,600.00' },
      { name: 'Coke', price: 'LKR 450.00' },
      { name: 'Salad', price: 'LKR 1,200.00' },
      { name: 'Coffee', price: 'LKR 1,250.00' }
    ],
    subtotal: 'LKR 10,000.00',
    discount: '-LKR 500.00',
    tax: 'LKR 1,000.00',
    tip: 'LKR 1,000.00',
    total: 'LKR 11,500.00'
  }
};



