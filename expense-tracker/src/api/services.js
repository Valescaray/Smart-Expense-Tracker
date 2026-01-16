import apiClient from './client';

// Auth API endpoints
export const authAPI = {
  // Get current authenticated user
  getCurrentUser: () => apiClient.get('/api/auth/me'),
  
  // Update current user profile
  updateProfile: (data) => apiClient.patch('/api/auth/me', data),
  
  // Register new user (usually auto-handled by middleware)
  register: (data) => apiClient.post('/api/auth/register', data),
};

// Transaction API endpoints
export const transactionAPI = {
  // Get all transactions with optional filters
  getAll: (params = {}) => apiClient.get('/api/transactions', { params }),
  
  // Get recent transactions
  getRecent: (limit = 10) => apiClient.get('/api/transactions/recent', { params: { limit } }),
  
  // Get transaction summary
  getSummary: () => apiClient.get('/api/transactions/summary'),
  
  // Get single transaction
  getById: (id) => apiClient.get(`/api/transactions/${id}`),
  
  // Create new transaction
  create: (data) => apiClient.post('/api/transactions', data),
  
  // Update transaction
  update: (id, data) => apiClient.patch(`/api/transactions/${id}`, data),
  
  // Delete transaction
  delete: (id) => apiClient.delete(`/api/transactions/${id}`),
};

// Budget API endpoints
export const budgetAPI = {
  // Get all budgets
  getAll: () => apiClient.get('/api/budgets'),
  
  // Get current budget
  getCurrent: () => apiClient.get('/api/budgets/current'),
  
  // Get single budget
  getById: (id) => apiClient.get(`/api/budgets/${id}`),
  
  // Create new budget
  create: (data) => apiClient.post('/api/budgets', data),
  
  // Update budget
  update: (id, data) => apiClient.patch(`/api/budgets/${id}`, data),
  
  // Delete budget
  delete: (id) => apiClient.delete(`/api/budgets/${id}`),
  
  // Category limits
  getCategoryLimits: (budgetId) => apiClient.get(`/api/budgets/${budgetId}/category-limits`),
  addCategoryLimit: (budgetId, data) => apiClient.post(`/api/budgets/${budgetId}/category-limits`, data),
  updateCategoryLimit: (budgetId, limitId, data) => apiClient.patch(`/api/budgets/${budgetId}/category-limits/${limitId}`, data),
  deleteCategoryLimit: (budgetId, limitId) => apiClient.delete(`/api/budgets/${budgetId}/category-limits/${limitId}`),
};

// Goal API endpoints
export const goalAPI = {
  // Get all goals
  getAll: () => apiClient.get('/api/goals'),
  
  // Get single goal
  getById: (id) => apiClient.get(`/api/goals/${id}`),
  
  // Create new goal
  create: (data) => apiClient.post('/api/goals', data),
  
  // Update goal
  update: (id, data) => apiClient.patch(`/api/goals/${id}`, data),
  
  // Delete goal
  delete: (id) => apiClient.delete(`/api/goals/${id}`),
  
  // Add contribution
  addContribution: (id, amount) => apiClient.post(`/api/goals/${id}/contribute`, { amount }),
};

// Analytics API endpoints
export const analyticsAPI = {
  // Get spending by category
  getSpendingByCategory: (params = {}) => apiClient.get('/api/analytics/spending-by-category', { params }),
  
  // Get spending by account
  getSpendingByAccount: (params = {}) => apiClient.get('/api/analytics/spending-by-account', { params }),
  
  // Get top categories
  getTopCategories: (params = {}) => apiClient.get('/api/analytics/top-categories', { params }),
  
  // Get monthly trends
  getMonthlyTrends: (params = {}) => apiClient.get('/api/analytics/monthly-trends', { params }),

  // Get achievements
  getAchievements: (params = {}) => apiClient.get('/api/analytics/achievements', { params }),

  // Get expenses trend
  getExpensesTrend: (params = {}) => apiClient.get('/api/analytics/expenses-trend', { params }),

  // Get income sources
  getIncomeSources: (params = {}) => apiClient.get('/api/analytics/income-sources', { params }),

  // Get income vs expense trend
  getInExpenseTrend: (params = {}) => apiClient.get('/api/analytics/in-expense-trend', { params }),

  // Get spending and savings
  getSpendingAndSavings: (params = {}) => apiClient.get('/api/analytics/spending-and-savings', { params }),
};

// User API endpoints (alias for auth endpoints for backward compatibility)
export const userAPI = {
  // Get current user profile
  getMe: () => apiClient.get('/api/auth/me'),
  
  // Update user profile
  updateMe: (data) => apiClient.patch('/api/auth/me', data),
  
  // Delete user account
  deleteAccount: () => apiClient.delete('/api/users/me'),
};

// Account API endpoints
export const accountAPI = {
  // Get all accounts
  getAll: () => apiClient.get('/api/accounts'),
  
  // Get single account
  getById: (id) => apiClient.get(`/api/accounts/${id}`),
  
  // Create new account
  create: (data) => apiClient.post('/api/accounts', data),
  
  // Update account
  update: (id, data) => apiClient.patch(`/api/accounts/${id}`, data),
  
  // Delete account
  delete: (id) => apiClient.delete(`/api/accounts/${id}`),
};

// Category API endpoints
export const categoryAPI = {
  // Get all categories
  getAll: () => apiClient.get('/api/categories'),
  
  // Get single category
  getById: (id) => apiClient.get(`/api/categories/${id}`),
  
  // Create new category
  create: (data) => apiClient.post('/api/categories', data),
  
  // Update category
  update: (id, data) => apiClient.patch(`/api/categories/${id}`, data),
  
  // Delete category
  delete: (id) => apiClient.delete(`/api/categories/${id}`),
};
