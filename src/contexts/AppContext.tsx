import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

// 用户类型定义
interface User {
  id: string;
  name: string;
  email: string;
  avatar: string;
  subscription: 'free' | 'basic' | 'pro' | 'enterprise';
  revenue: number;
  articlesCount: number;
  coursesCount: number;
  joinedDate: Date;
}

// 应用状态类型
interface AppState {
  user: User | null;
  isAuthenticated: boolean;
  theme: 'light' | 'dark';
  language: string;
  currency: string;
  notifications: Notification[];
  revenueData: RevenueData;
  isLoading: boolean;
}

interface RevenueData {
  monthlyRevenue: number;
  monthlyGoal: number;
  subscribers: number;
  conversionRate: number;
  avgRevenuePerUser: number;
  revenueSources: RevenueSource[];
  topProducts: Product[];
  recentTransactions: Transaction[];
}

interface RevenueSource {
  id: string;
  source: string;
  amount: number;
  percentage: number;
  growth: number;
}

interface Product {
  id: string;
  name: string;
  revenue: number;
  growth: number;
  category: string;
}

interface Transaction {
  id: string;
  date: Date;
  amount: number;
  type: 'subscription' | 'course' | 'affiliate' | 'ad' | 'other';
  description: string;
  status: 'completed' | 'pending' | 'failed';
}

interface Notification {
  id: string;
  title: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'error';
  read: boolean;
  timestamp: Date;
}

interface AppContextType extends AppState {
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
  updateUser: (userData: Partial<User>) => void;
  updateTheme: (theme: 'light' | 'dark') => void;
  updateLanguage: (language: string) => void;
  updateCurrency: (currency: string) => void;
  addNotification: (notification: Omit<Notification, 'id' | 'timestamp' | 'read'>) => void;
  markNotificationAsRead: (id: string) => void;
  clearNotifications: () => void;
  updateRevenueData: (data: Partial<RevenueData>) => void;
  simulateTransaction: (transaction: Omit<Transaction, 'id' | 'date' | 'status'>) => void;
  toggleSubscriptionModal: () => void;
  isSubscriptionModalOpen: boolean;
}

// 默认状态
const defaultState: AppState = {
  user: null,
  isAuthenticated: false,
  theme: 'light',
  language: 'en',
  currency: 'USD',
  notifications: [],
  revenueData: {
    monthlyRevenue: 28750,
    monthlyGoal: 50000,
    subscribers: 12458,
    conversionRate: 4.8,
    avgRevenuePerUser: 45.20,
    revenueSources: [
      { id: '1', source: 'Subscriptions', amount: 11500, percentage: 40, growth: 12 },
      { id: '2', source: 'Courses', amount: 8625, percentage: 30, growth: 18 },
      { id: '3', source: 'Ads', amount: 5750, percentage: 20, growth: 8 },
      { id: '4', source: 'Affiliate', amount: 2875, percentage: 10, growth: 25 },
    ],
    topProducts: [
      { id: '1', name: 'React Mastery Course', revenue: 12500, growth: 15, category: 'Courses' },
      { id: '2', name: 'Pro Subscription', revenue: 8500, growth: 8, category: 'Subscriptions' },
      { id: '3', name: 'AWS Credits', revenue: 3720, growth: 22, category: 'Affiliate' },
      { id: '4', name: 'Google AdSense', revenue: 2100, growth: 5, category: 'Ads' },
    ],
    recentTransactions: [
      { id: '1', date: new Date('2026-03-11'), amount: 299, type: 'subscription', description: 'Pro Plan Renewal', status: 'completed' },
      { id: '2', date: new Date('2026-03-10'), amount: 89, type: 'course', description: 'React Course Purchase', status: 'completed' },
      { id: '3', date: new Date('2026-03-09'), amount: 45, type: 'affiliate', description: 'AWS Commission', status: 'completed' },
      { id: '4', date: new Date('2026-03-08'), amount: 120, type: 'ad', description: 'Ad Revenue', status: 'pending' },
    ],
  },
  isLoading: false,
};

// 创建上下文
const AppContext = createContext<AppContextType | undefined>(undefined);

// 模拟用户数据
const mockUser: User = {
  id: 'user_123',
  name: 'Alex Johnson',
  email: 'alex@example.com',
  avatar: 'https://i.pravatar.cc/150?img=1',
  subscription: 'pro',
  revenue: 28750,
  articlesCount: 45,
  coursesCount: 8,
  joinedDate: new Date('2025-01-15'),
};

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [state, setState] = useState<AppState>(defaultState);
  const [isSubscriptionModalOpen, setIsSubscriptionModalOpen] = useState(false);

  // 从本地存储加载状态
  useEffect(() => {
    const savedState = localStorage.getItem('techprofitHubState');
    if (savedState) {
      try {
        const parsedState = JSON.parse(savedState);
        // 恢复日期对象
        if (parsedState.revenueData?.recentTransactions) {
          parsedState.revenueData.recentTransactions = parsedState.revenueData.recentTransactions.map(
            (t: any) => ({ ...t, date: new Date(t.date) })
          );
        }
        setState(parsedState);
      } catch (error) {
        console.error('Failed to load saved state:', error);
      }
    }
  }, []);

  // 保存状态到本地存储
  useEffect(() => {
    localStorage.setItem('techprofitHubState', JSON.stringify(state));
  }, [state]);

  // 登录功能
  const login = async (email: string, password: string) => {
    setState(prev => ({ ...prev, isLoading: true }));
    
    // 模拟API调用
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    setState(prev => ({
      ...prev,
      user: mockUser,
      isAuthenticated: true,
      isLoading: false,
    }));
    
    addNotification({
      title: 'Login Successful',
      message: 'Welcome back to TechProfitHub!',
      type: 'success',
    });
  };

  // 登出功能
  const logout = () => {
    setState(prev => ({
      ...prev,
      user: null,
      isAuthenticated: false,
    }));
    
    addNotification({
      title: 'Logged Out',
      message: 'You have been successfully logged out.',
      type: 'info',
    });
  };

  // 更新用户信息
  const updateUser = (userData: Partial<User>) => {
    setState(prev => ({
      ...prev,
      user: prev.user ? { ...prev.user, ...userData } : null,
    }));
  };

  // 更新主题
  const updateTheme = (theme: 'light' | 'dark') => {
    setState(prev => ({ ...prev, theme }));
    document.documentElement.classList.toggle('dark', theme === 'dark');
  };

  // 更新语言
  const updateLanguage = (language: string) => {
    setState(prev => ({ ...prev, language }));
  };

  // 更新货币
  const updateCurrency = (currency: string) => {
    setState(prev => ({ ...prev, currency }));
  };

  // 添加通知
  const addNotification = (notification: Omit<Notification, 'id' | 'timestamp' | 'read'>) => {
    const newNotification: Notification = {
      ...notification,
      id: Date.now().toString(),
      timestamp: new Date(),
      read: false,
    };
    
    setState(prev => ({
      ...prev,
      notifications: [newNotification, ...prev.notifications],
    }));
  };

  // 标记通知为已读
  const markNotificationAsRead = (id: string) => {
    setState(prev => ({
      ...prev,
      notifications: prev.notifications.map(notif =>
        notif.id === id ? { ...notif, read: true } : notif
      ),
    }));
  };

  // 清空通知
  const clearNotifications = () => {
    setState(prev => ({ ...prev, notifications: [] }));
  };

  // 更新收入数据
  const updateRevenueData = (data: Partial<RevenueData>) => {
    setState(prev => ({
      ...prev,
      revenueData: { ...prev.revenueData, ...data },
    }));
  };

  // 模拟交易
  const simulateTransaction = (transaction: Omit<Transaction, 'id' | 'date' | 'status'>) => {
    const newTransaction: Transaction = {
      ...transaction,
      id: Date.now().toString(),
      date: new Date(),
      status: 'completed',
    };
    
    setState(prev => ({
      ...prev,
      revenueData: {
        ...prev.revenueData,
        recentTransactions: [newTransaction, ...prev.revenueData.recentTransactions],
        monthlyRevenue: prev.revenueData.monthlyRevenue + transaction.amount,
      },
    }));
    
    addNotification({
      title: 'Transaction Completed',
      message: `Successfully processed $${transaction.amount} ${transaction.description}`,
      type: 'success',
    });
  };

  // 切换订阅模态框
  const toggleSubscriptionModal = () => {
    setIsSubscriptionModalOpen(!isSubscriptionModalOpen);
  };

  const value: AppContextType = {
    ...state,
    login,
    logout,
    updateUser,
    updateTheme,
    updateLanguage,
    updateCurrency,
    addNotification,
    markNotificationAsRead,
    clearNotifications,
    updateRevenueData,
    simulateTransaction,
    toggleSubscriptionModal,
    isSubscriptionModalOpen,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

// 自定义hook
export const useAppContext = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
};