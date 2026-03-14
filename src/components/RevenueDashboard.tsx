import React, { useState } from 'react';
import {
  ArrowTrendingUpIcon,
  CurrencyDollarIcon,
  UserGroupIcon,
  ChartBarIcon,
  ArrowTrendingDownIcon,
} from '@heroicons/react/24/outline';
import { motion } from 'framer-motion';
import {
  REVENUE_SOURCES,
  TOP_PRODUCTS,
  AD_UNITS,
  AFFILIATE_PRODUCTS,
  MONTHLY_REVENUE_GOAL,
  CURRENT_MONTHLY_REVENUE,
} from '../constants/data';

const RevenueDashboard: React.FC = () => {
  const [timeRange, setTimeRange] = useState('monthly');
  const [selectedMetric, setSelectedMetric] = useState('revenue');

  const stats = [
    {
      title: 'Monthly Revenue',
      value: `$${CURRENT_MONTHLY_REVENUE.toLocaleString()}`,
      change: '+15.2%',
      isPositive: true,
      icon: <CurrencyDollarIcon className="h-6 w-6" />,
      color: 'bg-blue-500',
    },
    {
      title: 'Active Subscribers',
      value: '12,458',
      change: '+8.7%',
      isPositive: true,
      icon: <UserGroupIcon className="h-6 w-6" />,
      color: 'bg-green-500',
    },
    {
      title: 'Conversion Rate',
      value: '4.8%',
      change: '+1.2%',
      isPositive: true,
      icon: <ArrowTrendingUpIcon className="h-6 w-6" />,
      color: 'bg-purple-500',
    },
    {
      title: 'Avg. Revenue/User',
      value: '$45.20',
      change: '+3.5%',
      isPositive: true,
      icon: <ChartBarIcon className="h-6 w-6" />,
      color: 'bg-orange-500',
    },
  ];

  const timeRanges = [
    { id: 'weekly', label: 'Weekly' },
    { id: 'monthly', label: 'Monthly' },
    { id: 'quarterly', label: 'Quarterly' },
    { id: 'yearly', label: 'Yearly' },
  ];

  const metrics = [
    { id: 'revenue', label: 'Revenue' },
    { id: 'subscribers', label: 'Subscribers' },
    { id: 'courses', label: 'Course Sales' },
    { id: 'ads', label: 'Ad Revenue' },
  ];

  // Calculate progress towards monthly goal
  const progressPercentage = (CURRENT_MONTHLY_REVENUE / MONTHLY_REVENUE_GOAL) * 100;

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Revenue Dashboard</h2>
          <p className="text-gray-600">Track your earnings and growth metrics</p>
        </div>

        <div className="flex space-x-4 mt-4 md:mt-0">
          {/* Time Range Selector */}
          <div className="bg-gray-100 rounded-lg p-1">
            {timeRanges.map((range) => (
              <button
                key={range.id}
                onClick={() => setTimeRange(range.id)}
                className={`px-3 py-1 rounded-md text-sm font-medium transition-colors ${
                  timeRange === range.id
                    ? 'bg-white text-gray-900 shadow'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                {range.label}
              </button>
            ))}
          </div>

          {/* Metric Selector */}
          <div className="bg-gray-100 rounded-lg p-1">
            {metrics.map((metric) => (
              <button
                key={metric.id}
                onClick={() => setSelectedMetric(metric.id)}
                className={`px-3 py-1 rounded-md text-sm font-medium transition-colors ${
                  selectedMetric === metric.id
                    ? 'bg-white text-gray-900 shadow'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                {metric.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="bg-gradient-to-br from-white to-gray-50 p-6 rounded-xl border border-gray-200 card-hover"
          >
            <div className="flex justify-between items-start mb-4">
              <div className={`p-3 rounded-lg ${stat.color} bg-opacity-10`}>
                <div className={stat.color.replace('bg-', 'text-')}>
                  {stat.icon}
                </div>
              </div>
              <div className={`flex items-center space-x-1 px-2 py-1 rounded-full text-sm ${
                stat.isPositive
                  ? 'bg-green-100 text-green-800'
                  : 'bg-red-100 text-red-800'
              }`}>
                {stat.isPositive ? (
                  <ArrowTrendingUpIcon className="h-4 w-4" />
                ) : (
                  <ArrowTrendingDownIcon className="h-4 w-4" />
                )}
                <span>{stat.change}</span>
              </div>
            </div>
            <div className="text-2xl font-bold text-gray-900">{stat.value}</div>
            <div className="text-gray-500 text-sm">{stat.title}</div>
          </motion.div>
        ))}
      </div>

      {/* Revenue Goal Progress */}
      <div className="mb-8">
        <div className="flex justify-between items-center mb-2">
          <h3 className="font-semibold text-gray-900">Monthly Revenue Goal</h3>
          <span className="text-sm text-gray-600">
            ${CURRENT_MONTHLY_REVENUE.toLocaleString()} / ${MONTHLY_REVENUE_GOAL.toLocaleString()}
          </span>
        </div>
        <div className="h-4 bg-gray-200 rounded-full overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${progressPercentage}%` }}
            transition={{ duration: 1, ease: 'easeOut' }}
            className="h-full bg-gradient-to-r from-primary-500 to-blue-500 rounded-full"
          ></motion.div>
        </div>
        <div className="flex justify-between text-sm text-gray-600 mt-2">
          <span>Target: ${MONTHLY_REVENUE_GOAL.toLocaleString()}</span>
          <span>{progressPercentage.toFixed(1)}% Complete</span>
        </div>
      </div>

      {/* Revenue Sources & Top Products */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Revenue Sources */}
        <div>
          <h3 className="font-semibold text-gray-900 mb-4">Revenue Sources</h3>
          <div className="space-y-4">
            {REVENUE_SOURCES.map((source, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className="h-10 w-10 rounded-lg bg-gradient-to-br from-primary-100 to-blue-100 flex items-center justify-center">
                    <span className="text-primary-600 font-semibold">{source.percentage}%</span>
                  </div>
                  <div>
                    <div className="font-medium text-gray-900">{source.source}</div>
                    <div className="text-sm text-gray-500">${source.amount.toLocaleString()} monthly</div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-bold text-gray-900">${source.amount.toLocaleString()}</div>
                  <div className="text-sm text-green-600">+12%</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Top Products */}
        <div>
          <h3 className="font-semibold text-gray-900 mb-4">Top Performing Products</h3>
          <div className="space-y-4">
            {TOP_PRODUCTS.map((product, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className="h-10 w-10 rounded-lg bg-gradient-to-br from-green-100 to-emerald-100 flex items-center justify-center">
                    <span className="text-green-600 font-semibold">#{index + 1}</span>
                  </div>
                  <div>
                    <div className="font-medium text-gray-900">{product.name}</div>
                    <div className="text-sm text-gray-500">${product.revenue.toLocaleString()} revenue</div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-bold text-gray-900">${product.revenue.toLocaleString()}</div>
                  <div className={`text-sm ${product.growth > 0 ? 'text-green-600' : 'text-red-600'}`}>
                    {product.growth > 0 ? '+' : ''}{product.growth}%
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Ad Units & Affiliate Products */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-8">
        {/* Ad Units */}
        <div>
          <h3 className="font-semibold text-gray-900 mb-4">Ad Performance</h3>
          <div className="space-y-3">
            {AD_UNITS.map((ad, index) => (
              <div key={index} className="p-3 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg">
                <div className="flex justify-between items-center mb-2">
                  <span className="font-medium text-gray-900">{ad.name}</span>
                  <span className="px-2 py-1 bg-blue-100 text-blue-800 rounded-full text-xs font-medium">
                    {ad.platform}
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <div>
                    <div className="text-gray-600">Revenue</div>
                    <div className="font-semibold">${ad.monthlyRevenue.toLocaleString()}</div>
                  </div>
                  <div>
                    <div className="text-gray-600">CTR</div>
                    <div className="font-semibold">{ad.clickRate}%</div>
                  </div>
                  <div>
                    <div className="text-gray-600">Type</div>
                    <div className="font-semibold">{ad.type}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Affiliate Products */}
        <div>
          <h3 className="font-semibold text-gray-900 mb-4">Affiliate Earnings</h3>
          <div className="space-y-3">
            {AFFILIATE_PRODUCTS.map((product, index) => (
              <div key={index} className="p-3 bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg">
                <div className="flex justify-between items-center mb-2">
                  <span className="font-medium text-gray-900">{product.name}</span>
                  <span className="px-2 py-1 bg-green-100 text-green-800 rounded-full text-xs font-medium">
                    {product.commissionRate}% Commission
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <div>
                    <div className="text-gray-600">Sales</div>
                    <div className="font-semibold">{product.monthlySales}</div>
                  </div>
                  <div>
                    <div className="text-gray-600">Commission</div>
                    <div className="font-semibold">${product.commission}</div>
                  </div>
                  <div>
                    <div className="text-gray-600">Category</div>
                    <div className="font-semibold">{product.category}</div>
                  </div>
                </div>
                <button className="w-full mt-3 px-3 py-2 bg-white border border-green-300 text-green-700 rounded-lg text-sm font-medium hover:bg-green-50 transition-colors">
                  View Affiliate Link
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Summary */}
      <div className="mt-8 p-6 bg-gradient-to-r from-primary-50 to-blue-50 rounded-xl">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div>
            <h4 className="text-lg font-semibold text-gray-900">Ready to Scale?</h4>
            <p className="text-gray-600">Join our Pro plan to unlock advanced analytics and automation</p>
          </div>
          <button className="btn-primary mt-4 md:mt-0 px-8 py-3">
            Upgrade to Pro
          </button>
        </div>
      </div>
    </div>
  );
};

export default RevenueDashboard;