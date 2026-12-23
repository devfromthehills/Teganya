export const INITIAL_CATEGORIES = [
  {
    id: 'food',
    label: 'Food & Groceries',
    icon: 'restaurant',
    bgClass: 'bg-amber-100 text-amber-800 border-amber-200',
    colorHex: '#B45309',
    monthlyBudget: 150000
  },
  {
    id: 'transport',
    label: 'Transport & Moto',
    icon: 'two_wheeler',
    bgClass: 'bg-sky-100 text-sky-800 border-sky-200',
    colorHex: '#0369A1',
    monthlyBudget: 60000
  },
  {
    id: 'utilities',
    label: 'Utilities & Bills',
    icon: 'bolt',
    bgClass: 'bg-purple-100 text-purple-800 border-purple-200',
    colorHex: '#7E22CE',
    monthlyBudget: 45000
  },
  {
    id: 'shopping',
    label: 'Shopping & Gear',
    icon: 'shopping_bag',
    bgClass: 'bg-rose-100 text-rose-800 border-rose-200',
    colorHex: '#BE123C',
    monthlyBudget: 80000
  },
  {
    id: 'health',
    label: 'Health & Care',
    icon: 'local_hospital',
    bgClass: 'bg-emerald-100 text-emerald-800 border-emerald-200',
    colorHex: '#047857',
    monthlyBudget: 30000
  },
  {
    id: 'income',
    label: 'Income & Salary',
    icon: 'payments',
    bgClass: 'bg-green-100 text-green-800 border-green-200',
    colorHex: '#006948',
    monthlyBudget: 0
  }
];

export const INITIAL_USSD_SHORTCUTS = [
  {
    id: 'momo-send',
    title: 'P2P Transfer (Send Money)',
    subtitle: 'Transfer funds directly to another MTN or Airtel mobile number',
    code: '*182*1*1#',
    template: '*182*1*1*{phone}*{amount}#',
    category: 'Transfer',
    provider: 'MTN MoMo',
    icon: 'send',
    popular: true,
    syntaxColor: '#34D399'
  },
  {
    id: 'momo-pay',
    title: 'Pay Merchant (MoMo Pay)',
    subtitle: 'Direct cashless checkout at supermarkets, restaurants, and shops',
    code: '*182*8*1#',
    template: '*182*8*1*{code}*{amount}#',
    category: 'Merchant',
    provider: 'MTN MoMo',
    icon: 'storefront',
    popular: true,
    syntaxColor: '#38BDF8'
  },
  {
    id: 'momo-airtime',
    title: 'Buy Airtime & Cellular Packs',
    subtitle: 'Instant self or third-party voice and LTE data bundle top-up',
    code: '*182*2*1#',
    template: '*182*2*1*{amount}#',
    category: 'Telecom',
    provider: 'MTN MoMo',
    icon: 'signal_cellular_alt',
    popular: true,
    syntaxColor: '#FBBF24'
  },
  {
    id: 'eucl-cashpower',
    title: 'EUCL Cashpower (Electricity)',
    subtitle: 'Prepaid home electricity token purchase via MoMo utility gateway',
    code: '*182*3*1*1#',
    template: '*182*3*1*1*{meter}*{amount}#',
    category: 'Utilities',
    provider: 'REG / EUCL',
    icon: 'flash_on',
    popular: false,
    syntaxColor: '#A78BFA'
  },
  {
    id: 'irembo-pay',
    title: 'Irembo Gov Services',
    subtitle: 'Pay official administrative invoices, permits, and notarizations',
    code: '*909#',
    template: '*909*{billId}#',
    category: 'Government',
    provider: 'Irembo',
    icon: 'account_balance',
    popular: false,
    syntaxColor: '#F472B6'
  },
  {
    id: 'bank-pull',
    title: 'Bank to MoMo Pull',
    subtitle: 'Directly fund your mobile wallet from linked BK or I&M account',
    code: '*182*4*1#',
    template: '*182*4*1*{amount}#',
    category: 'Banking',
    provider: 'Inter-Bank',
    icon: 'sync_alt',
    popular: false,
    syntaxColor: '#60A5FA'
  }
];

export const INITIAL_TRANSACTIONS = [
  {
    id: 'tx-1',
    title: 'Simba Supermarket (Kigali Heights)',
    category: 'food',
    amount: 28500,
    type: 'expense',
    paymentMethod: 'momo',
    date: '2026-10-21',
    time: '10:45 AM',
    note: 'Weekly household groceries & pantry supplies',
    ussdCode: '*182*8*1*20491*28500#'
  },
  {
    id: 'tx-2',
    title: 'Moto Taxi to Nyarutarama',
    category: 'transport',
    amount: 1500,
    type: 'expense',
    paymentMethod: 'cash',
    date: '2026-10-21',
    time: '08:30 AM',
    note: 'Morning commute fare (Paid in Cash)'
  },
  {
    id: 'tx-3',
    title: 'EUCL Cashpower Electricity Token',
    category: 'utilities',
    amount: 20000,
    type: 'expense',
    paymentMethod: 'momo',
    date: '2026-10-20',
    time: '07:15 PM',
    note: 'Token #4820-9182-0193-4821 (89.2 kWh)',
    ussdCode: '*182*3*1*1*0419284*20000#'
  },
  {
    id: 'tx-4',
    title: 'Client UX Retainer Payout',
    category: 'income',
    amount: 650000,
    type: 'income',
    paymentMethod: 'bank',
    date: '2026-10-19',
    time: '02:00 PM',
    note: 'Monthly frontend milestone settlement'
  },
  {
    id: 'tx-5',
    title: 'Question Coffee (Gishushu)',
    category: 'food',
    amount: 4500,
    type: 'expense',
    paymentMethod: 'momo',
    date: '2026-10-18',
    time: '04:20 PM',
    note: 'Pour-over brew and almond croissant',
    ussdCode: '*182*8*1*11029*4500#'
  },
  {
    id: 'tx-6',
    title: 'CanalBox High-Speed Fiber Internet',
    category: 'utilities',
    amount: 25000,
    type: 'expense',
    paymentMethod: 'momo',
    date: '2026-10-16',
    time: '11:00 AM',
    note: 'Monthly 50 Mbps uncapped subscription',
    ussdCode: '*182*3*2*25000#'
  },
  {
    id: 'tx-7',
    title: 'Fresh Fruits at Kimironko Market',
    category: 'food',
    amount: 6200,
    type: 'expense',
    paymentMethod: 'cash',
    date: '2026-10-15',
    time: '05:40 PM',
    note: 'Avocados, passion fruits, mangoes'
  },
  {
    id: 'tx-8',
    title: 'Moto Taxi to Downtown',
    category: 'transport',
    amount: 1200,
    type: 'expense',
    paymentMethod: 'cash',
    date: '2026-10-14',
    time: '09:10 AM',
    note: 'Meeting ride'
  }
];

export const INITIAL_REMINDERS = [
  {
    id: 'rem-1',
    title: 'Unlogged Cash: Evening Market Run',
    description: 'You withdrew 20,000 RWF yesterday at 17:30. 13,800 RWF remains untracked.',
    suggestedAmount: 6200,
    suggestedCategory: 'food',
    timestamp: 'Yesterday at 5:30 PM',
    resolved: false
  },
  {
    id: 'rem-2',
    title: 'Suspected Moto Commute Payment',
    description: 'Location pin at Remera Junction detected. Record your commute fare?',
    suggestedAmount: 1500,
    suggestedCategory: 'transport',
    timestamp: 'Today at 8:30 AM',
    resolved: false
  }
];
