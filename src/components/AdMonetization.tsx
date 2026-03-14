import React, { useState } from 'react';
import {
  ChartBarIcon,
  CurrencyDollarIcon,
  ArrowTrendingUpIcon,
  EyeIcon,
  CursorArrowRaysIcon,
  AdjustmentsHorizontalIcon,
  GlobeAltIcon,
  ClockIcon
} from '@heroicons/react/24/outline';
import { motion } from 'framer-motion';

const AdMonetization: React.FC = () => {
  const [adPlatform, setAdPlatform] = useState('google');
  const [optimizationMode, setOptimizationMode] = useState('auto');

  const adPlatforms = [
    {
      id: 'google',
      name: 'Google AdSense',
      revenue: 1850,
      rpm: 12.5,
      fillRate: 92,
      icon: '🔍',
      color: 'bg-blue-100 text-blue-800',
    },
    {
      id: 'mediavine',
      name: 'Mediavine',
      revenue: 2450,
      rpm: 15.8,
      fillRate: 98,
      icon: '🍇',
      color: 'bg-purple-100 text-purple-800',
    },
    {
      id: 'ezoic',
      name: 'Ezoic',
      revenue: 1950,
      rpm: 13.2,
      fillRate: 95,
      icon: '⚡',
      color: 'bg-orange-100 text-orange-800',
    },
    {
      id: 'adthrive',
      name: 'AdThrive',
      revenue: 2750,
      rpm: 18.5,
      fillRate: 99,
      icon: '🚀',
      color: 'bg-green-100 text-green-800',
    },
  ];

  const adUnits = [
    {
      id: 'header',
      name: 'Header Banner',
      type: 'display',
      size: '970x250',
      revenue: 850,
      ctr: 1.8,
      viewability: 78,
      status: 'active',
    },
    {
      id: 'sidebar',
      name: 'Sidebar Ad',
      type: 'display',
      size: '300x600',
      revenue: 650,
      ctr: 2.2,
      viewability: 82,
      status: 'active',
    },
    {
      id: 'incontent',
      name: 'In-Content Ad',
      type: 'native',
      size: '728x90',
      revenue: 750,
      ctr: 3.1,
      viewability: 88,
      status: 'active',
    },
    {
      id: 'sticky',
      name: 'Sticky Footer',
      type: 'display',
      size: '320x50',
      revenue: 420,
      ctr: 2.8,
      viewability: 92,
      status: 'testing',
    },
  ];

  const optimizationModes = [
    { id: 'auto', name: 'Auto-Optimize', description: 'AI-powered optimization' },
    { id: 'manual', name: 'Manual Control', description: 'Full control over placements' },
    { id: 'balanced', name: 'Balanced', description: 'Mix of automation and control' },
  ];

  const revenueTimeline = [
    { month: 'Jan', revenue: 1850 },
    { month: 'Feb', revenue: 2150 },
    { month: 'Mar', revenue: 2450 },
    { month: 'Apr', revenue: 2750 },
    { month: 'May', revenue: 2950 },
    { month: 'Jun', revenue: 3200 },
  ];

  const maxRevenue = Math.max(...revenueTimeline.map(d => d.revenue));

  return (
    <div className="bg-white rounded-2xl shadow-lg p-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Ad Monetization</h2>
          <p className="text-gray-600">Maximize revenue with intelligent ad placements</p>
        </div>
        <div className="flex items-center space-x-2 px-4 py-2 bg-green-100 text-green-800 rounded-full">
          <ArrowTrendingUpIcon className="h-5 w-5" />
          <span className="font-semibold">+28% This Month</span>
        </div>
      </div>

      {/* Revenue Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-6 rounded-xl">
          <div className="flex items-center justify-between mb-4">
            <CurrencyDollarIcon className="h-8 w-8 text-blue-600" />
            <span className="text-sm font-medium text-blue-700">Current Month</span>
          </div>
          <div className="text-3xl font-bold text-gray-900">$2,750</div>
          <div className="text-sm text-gray-600">Ad Revenue</div>
        </div>
        
        <div className="bg-gradient-to-br from-green-50 to-green-100 p-6 rounded-xl">
          <div className="flex items-center justify-between mb-4">
            <ChartBarIcon className="h-8 w-8 text-green-600" />
            <span className="text-sm font-medium text-green-700">RPM</span>
          </div>
          <div className="text-3xl font-bold text-gray-900">$15.80</div>
          <div className="text-sm text-gray-600">Revenue Per 1k Views</div>
        </div>
        
        <div className="bg-gradient-to-br from-purple-50 to-purple-100 p-6 rounded-xl">
          <div className="flex items-center justify-between mb-4">
            <EyeIcon className="h-8 w-8 text-purple-600" />
            <span className="text-sm font-medium text-purple-700">Viewability</span>
          </div>
          <div className="text-3xl font-bold text-gray-900">85%</div>
          <div className="text-sm text-gray-600">Avg. Ad Viewability</div>
        </div>
        
        <div className="bg-gradient-to-br from-orange-50 to-orange-100 p-6 rounded-xl">
          <div className="flex items-center justify-between mb-4">
            <CursorArrowRaysIcon className="h-8 w-8 text-orange-600" />
            <span className="text-sm font-medium text-orange-700">CTR</span>
          </div>
          <div className="text-3xl font-bold text-gray-900">2.4%</div>
          <div className="text-sm text-gray-600">Click-Through Rate</div>
        </div>
      </div>

      {/* Revenue Timeline Chart */}
      <div className="mb-8">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-semibold text-gray-900">Revenue Growth</h3>
          <span className="text-sm text-gray-600">Last 6 Months</span>
        </div>
        <div className="h-48 bg-gradient-to-b from-gray-50 to-white rounded-lg p-4">
          <div className="flex items-end h-full space-x-2">
            {revenueTimeline.map((monthData, index) => {
              const height = (monthData.revenue / maxRevenue) * 100;
              return (
                <div key={index} className="flex-1 flex flex-col items-center">
                  <motion.div
                    initial={{ height: 0 }}
                    animate={{ height: `${height}%` }}
                    transition={{ delay: index * 0.1, duration: 0.5 }}
                    className="w-full bg-gradient-to-t from-primary-500 to-blue-500 rounded-t-lg transition-all duration-300 hover:opacity-80"
                  />
                  <div className="mt-2 text-xs text-gray-600">{monthData.month}</div>
                  <div className="mt-1 text-xs font-semibold">${monthData.revenue}</div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Ad Platforms */}
      <div className="mb-8">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Ad Platforms</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {adPlatforms.map((platform) => (
            <button
              key={platform.id}
              onClick={() => setAdPlatform(platform.id)}
              className={`p-4 rounded-xl border-2 transition-all text-left ${
                adPlatform === platform.id
                  ? 'border-primary-500 bg-primary-50'
                  : 'border-gray-200 hover:border-primary-300'
              }`}
            >
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center space-x-3">
                  <span className="text-2xl">{platform.icon}</span>
                  <div>
                    <div className="font-medium text-gray-900">{platform.name}</div>
                    <div className={`text-xs px-2 py-1 rounded-full ${platform.color}`}>
                      Active
                    </div>
                  </div>
                </div>
                {adPlatform === platform.id && (
                  <div className="h-3 w-3 rounded-full bg-primary-500"></div>
                )}
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <div className="text-2xl font-bold text-gray-900">${platform.revenue}</div>
                  <div className="text-xs text-gray-500">Revenue</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-gray-900">${platform.rpm}</div>
                  <div className="text-xs text-gray-500">RPM</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-gray-900">{platform.fillRate}%</div>
                  <div className="text-xs text-gray-500">Fill Rate</div>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Ad Units */}
      <div className="mb-8">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-semibold text-gray-900">Ad Units</h3>
          <button className="px-4 py-2 bg-primary-600 text-white rounded-lg text-sm font-medium hover:bg-primary-700">
            + Add New Ad Unit
          </button>
        </div>
        <div className="space-y-4">
          {adUnits.map((unit) => (
            <div
              key={unit.id}
              className="p-4 border border-gray-200 rounded-xl hover:border-primary-300 transition-colors"
            >
              <div className="flex flex-col md:flex-row md:items-center justify-between">
                <div className="flex items-center space-x-4 mb-4 md:mb-0">
                  <div className="h-12 w-20 bg-gradient-to-r from-gray-100 to-gray-200 rounded-lg flex items-center justify-center">
                    <span className="text-xs font-medium text-gray-700">{unit.size}</span>
                  </div>
                  <div>
                    <div className="font-medium text-gray-900">{unit.name}</div>
                    <div className="flex items-center space-x-3 mt-1">
                      <span className="text-sm text-gray-600">{unit.type}</span>
                      <span className={`text-xs px-2 py-1 rounded-full ${
                        unit.status === 'active'
                          ? 'bg-green-100 text-green-800'
                          : 'bg-yellow-100 text-yellow-800'
                      }`}>
                        {unit.status === 'active' ? 'Active' : 'Testing'}
                      </span>
                    </div>
                  </div>
                </div>
                
                <div className="grid grid-cols-3 gap-6">
                  <div className="text-center">
                    <div className="text-xl font-bold text-gray-900">${unit.revenue}</div>
                    <div className="text-xs text-gray-500">Revenue</div>
                  </div>
                  <div className="text-center">
                    <div className="text-xl font-bold text-gray-900">{unit.ctr}%</div>
                    <div className="text-xs text-gray-500">CTR</div>
                  </div>
                  <div className="text-center">
                    <div className="text-xl font-bold text-gray-900">{unit.viewability}%</div>
                    <div className="text-xs text-gray-500">Viewability</div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Optimization Settings */}
      <div className="mb-8">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Optimization Settings</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {optimizationModes.map((mode) => (
            <button
              key={mode.id}
              onClick={() => setOptimizationMode(mode.id)}
              className={`p-6 rounded-xl border-2 transition-all ${
                optimizationMode === mode.id
                  ? 'border-primary-500 bg-primary-50'
                  : 'border-gray-200 hover:border-primary-300'
              }`}
            >
              <div className="flex items-center space-x-3 mb-3">
                <AdjustmentsHorizontalIcon className={`h-6 w-6 ${
                  optimizationMode === mode.id ? 'text-primary-600' : 'text-gray-600'
                }`} />
                <div>
                  <div className="font-medium text-gray-900">{mode.name}</div>
                  <div className="text-sm text-gray-600">{mode.description}</div>
                </div>
              </div>
              {optimizationMode === mode.id && (
                <div className="text-sm text-primary-600 font-medium">
                  Currently Active
                </div>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Performance Insights */}
      <div className="p-6 bg-gradient-to-r from-gray-900 to-gray-800 rounded-xl text-white">
        <div className="flex items-center space-x-3 mb-6">
          <GlobeAltIcon className="h-8 w-8 text-primary-400" />
          <div>
            <h4 className="text-xl font-semibold">Performance Insights</h4>
            <p className="text-gray-300">AI-powered recommendations</p>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-4 bg-gray-800 rounded-lg">
            <div className="flex items-center space-x-2 mb-3">
              <ClockIcon className="h-5 w-5 text-green-400" />
              <span className="font-medium">Peak Hours</span>
            </div>
            <div className="text-2xl font-bold">2-5 PM EST</div>
            <div className="text-sm text-gray-300">Highest CTR & RPM</div>
          </div>
          
          <div className="p-4 bg-gray-800 rounded-lg">
            <div className="flex items-center space-x-2 mb-3">
              <CursorArrowRaysIcon className="h-5 w-5 text-blue-400" />
              <span className="font-medium">Best Performing</span>
            </div>
            <div className="text-2xl font-bold">In-Content Ads</div>
            <div className="text-sm text-gray-300">3.1% CTR, $18.2 RPM</div>
          </div>
          
          <div className="p-4 bg-gray-800 rounded-lg">
            <div className="flex items-center space-x-2 mb-3">
              <ArrowTrendingUpIcon className="h-5 w-5 text-yellow-400" />
              <span className="font-medium">Revenue Boost</span>
            </div>
            <div className="text-2xl font-bold">+32% Possible</div>
            <div className="text-sm text-gray-300">With suggested optimizations</div>
          </div>
        </div>

        <div className="mt-6 pt-6 border-t border-gray-700">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div>
              <p className="text-gray-300">
                Enable auto-optimization to increase revenue by up to 32%
              </p>
            </div>
            <button className="mt-4 md:mt-0 px-6 py-3 bg-primary-600 text-white rounded-lg font-semibold hover:bg-primary-700 transition-colors">
              Enable Auto-Optimize
            </button>
          </div>
        </div>
      </div>

      {/* Ad Compliance */}
      <div className="mt-8 p-6 bg-yellow-50 border border-yellow-200 rounded-xl">
        <div className="flex items-start space-x-3">
          <div className="p-2 bg-yellow-100 rounded-lg">
            <span className="text-yellow-800 font-bold">⚠️</span>
          </div>
          <div>
            <h4 className="font-semibold text-gray-900 mb-2">Compliance Notice</h4>
            <p className="text-gray-600 text-sm">
              Ensure your ads comply with platform policies. High-quality content 
              and user experience directly impact ad revenue. Avoid excessive ad 
              density and maintain a balance between monetization and user experience.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdMonetization;