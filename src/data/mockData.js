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
  { id: 'usr_chinthani', name: 'Chinthani Munasinghe', shortName: 'Chinthani', isCurrentUser: true, phone: '+94 77 123 4567', bank: 'Commercial Bank (8001928374)' },
  { id: 'usr_kayoothini', name: 'Kayoothini Sivanantham', shortName: 'Kayoothini', isCurrentUser: false, phone: '+94 71 987 6543', bank: 'Commercial Bank (8002441920)' },
  { id: 'usr_ashan', name: 'Ashan Perera', shortName: 'Ashan', isCurrentUser: false, phone: '+94 76 555 4321', bank: 'Sampath Bank (1002391029)' },
  { id: 'usr_daham', name: 'Daham Bandara', shortName: 'Daham', isCurrentUser: false, phone: '+94 70 888 1234', bank: 'Bank of Ceylon (7019283741)' },
  { id: 'usr_senith', name: 'Senith Wickrama', shortName: 'Senith', isCurrentUser: false, phone: '+94 77 333 9988', bank: 'HNB (9018273645)' },
  { id: 'usr_dhanushan', name: 'Dhanushan Raj', shortName: 'Dhanushan', isCurrentUser: false, phone: '+94 75 444 8822', bank: 'Commercial Bank (8003928172)' }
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
      from: 'Kayoothini Sivanantham',
      fromId: 'usr_kayoothini',
      to: 'Chinthani Munasinghe',
      toId: 'usr_chinthani',
      amount: 2500,
      currency: 'LKR',
      method: 'Bank Transfer (Commercial Bank)',
      status: 'Ready to Settle'
    },
    {
      id: 'tf_2',
      from: 'Ashan Perera',
      fromId: 'usr_ashan',
      to: 'Chinthani Munasinghe',
      toId: 'usr_chinthani',
      amount: 4200,
      currency: 'LKR',
      method: 'Sampath Bank',
      status: 'Pending'
    },
    {
      id: 'tf_3',
      from: 'Daham Bandara',
      fromId: 'usr_daham',
      to: 'Chinthani Munasinghe',
      toId: 'usr_chinthani',
      amount: 800,
      currency: 'LKR',
      method: 'BOC Online',
      status: 'Pending'
    }
  ]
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
