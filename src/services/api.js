import { mockUsers, mockCustomers, mockTransactions, mockSalesData, mockTopProducts, mockRevenueVsExpenses, mockCustomerGrowth, mockDashboardStats, mockPaymentMethods, mockStatusDistribution } from './mockData';

// Simulate API delay
const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

// Authentication API
export const authAPI = {
  login: async (email, password) => {
    await delay(1000);
    console.log('API login called with:', { email, password });
    console.log('Available users:', mockUsers);
    const user = mockUsers.find(u => u.email === email);
    console.log('Found user:', user);
    if (user && password === '12345678') {
      console.log('Login successful');
      return {
        user,
        token: 'mock-jwt-token-' + Date.now(),
      };
    }
    console.log('Login failed - invalid credentials');
    throw new Error('Invalid credentials');
  },

  signup: async (userData) => {
    await delay(1000);
    const newUser = {
      id: mockUsers.length + 1,
      ...userData,
      role: 'user',
      avatar: `https://i.pravatar.cc/150?img=${mockUsers.length + 1}`,
    };
    return {
      user: newUser,
      token: 'mock-jwt-token-' + Date.now(),
    };
  },

  logout: async () => {
    await delay(500);
    return { success: true };
  },
};

// Dashboard API
export const dashboardAPI = {
  getStats: async () => {
    await delay(800);
    return mockDashboardStats;
  },

  getSalesData: async () => {
    await delay(600);
    return mockSalesData;
  },

  getTopProducts: async () => {
    await delay(500);
    return mockTopProducts;
  },

  getRevenueVsExpenses: async () => {
    await delay(600);
    return mockRevenueVsExpenses;
  },

  getCustomerGrowth: async () => {
    await delay(500);
    return mockCustomerGrowth;
  },

  getPaymentMethods: async () => {
    await delay(400);
    return mockPaymentMethods;
  },

  getStatusDistribution: async () => {
    await delay(400);
    return mockStatusDistribution;
  },
};

// Customers API
export const customersAPI = {
  getAll: async (filters = {}) => {
    await delay(800);
    let filteredCustomers = [...mockCustomers];

    if (filters.search) {
      const searchTerm = filters.search.toLowerCase();
      filteredCustomers = filteredCustomers.filter(customer =>
        customer.name.toLowerCase().includes(searchTerm) ||
        customer.email.toLowerCase().includes(searchTerm)
      );
    }

    if (filters.status) {
      filteredCustomers = filteredCustomers.filter(customer =>
        customer.status === filters.status
      );
    }

    return {
      data: filteredCustomers,
      total: filteredCustomers.length,
    };
  },

  getById: async (id) => {
    await delay(500);
    const customer = mockCustomers.find(c => c.id === parseInt(id));
    if (!customer) {
      throw new Error('Customer not found');
    }
    return customer;
  },

  create: async (customerData) => {
    await delay(1000);
    const newCustomer = {
      id: mockCustomers.length + 1,
      ...customerData,
      joinDate: new Date().toISOString().split('T')[0],
      purchases: 0,
    };
    return newCustomer;
  },

  update: async (id, customerData) => {
    await delay(800);
    const customer = mockCustomers.find(c => c.id === parseInt(id));
    if (!customer) {
      throw new Error('Customer not found');
    }
    return { ...customer, ...customerData };
  },

  delete: async (id) => {
    await delay(600);
    const customer = mockCustomers.find(c => c.id === parseInt(id));
    if (!customer) {
      throw new Error('Customer not found');
    }
    return { success: true };
  },
};

// Transactions API
export const transactionsAPI = {
  getAll: async (filters = {}) => {
    await delay(800);
    let filteredTransactions = [...mockTransactions];

    if (filters.search) {
      const searchTerm = filters.search.toLowerCase();
      filteredTransactions = filteredTransactions.filter(transaction =>
        transaction.id.toLowerCase().includes(searchTerm) ||
        transaction.customerName.toLowerCase().includes(searchTerm) ||
        transaction.product.toLowerCase().includes(searchTerm)
      );
    }

    if (filters.status) {
      filteredTransactions = filteredTransactions.filter(transaction =>
        transaction.status === filters.status
      );
    }

    if (filters.dateRange) {
      filteredTransactions = filteredTransactions.filter(transaction => {
        const transactionDate = new Date(transaction.date);
        return transactionDate >= filters.dateRange.start &&
               transactionDate <= filters.dateRange.end;
      });
    }

    return {
      data: filteredTransactions,
      total: filteredTransactions.length,
    };
  },

  getById: async (id) => {
    await delay(500);
    const transaction = mockTransactions.find(t => t.id === id);
    if (!transaction) {
      throw new Error('Transaction not found');
    }
    return transaction;
  },

  create: async (transactionData) => {
    await delay(1000);
    const newTransaction = {
      id: `TXN-${String(mockTransactions.length + 1).padStart(3, '0')}`,
      ...transactionData,
      date: new Date().toISOString(),
    };
    return newTransaction;
  },

  update: async (id, transactionData) => {
    await delay(800);
    const transaction = mockTransactions.find(t => t.id === id);
    if (!transaction) {
      throw new Error('Transaction not found');
    }
    return { ...transaction, ...transactionData };
  },

  delete: async (id) => {
    await delay(600);
    const transaction = mockTransactions.find(t => t.id === id);
    if (!transaction) {
      throw new Error('Transaction not found');
    }
    return { success: true };
  },
};

// Profile API
export const profileAPI = {
  getProfile: async (userId) => {
    await delay(600);
    const user = mockUsers.find(u => u.id === parseInt(userId));
    if (!user) {
      throw new Error('User not found');
    }
    return user;
  },

  updateProfile: async (userId, profileData) => {
    await delay(1000);
    const user = mockUsers.find(u => u.id === parseInt(userId));
    if (!user) {
      throw new Error('User not found');
    }
    return { ...user, ...profileData };
  },

  changePassword: async (userId, passwordData) => {
    await delay(1000);
    // In a real app, this would validate current password and hash the new one
    return { success: true };
  },
};

// Settings API
export const settingsAPI = {
  getSettings: async (userId) => {
    await delay(500);
    return {
      theme: 'light',
      language: 'en',
      notifications: {
        email: true,
        push: true,
        sms: false,
      },
    };
  },

  updateSettings: async (userId, settings) => {
    await delay(800);
    return settings;
  },
}; 