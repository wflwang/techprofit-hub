import React from 'react';
import { Link } from 'react-router-dom';
import { 
  ArrowRightIcon, 
  ChartBarIcon, 
  CurrencyDollarIcon,
  AcademicCapIcon,
  UserGroupIcon 
} from '@heroicons/react/24/outline';
import { motion } from 'framer-motion';

const EnhancedHeroSection: React.FC = () => {
  const stats = [
    { icon: <CurrencyDollarIcon className="h-6 w-6" />, label: 'Monthly Revenue', value: '$27,500+' },
    { icon: <UserGroupIcon className="h-6 w-6" />, label: 'Active Members', value: '50,000+' },
    { icon: <AcademicCapIcon className="h-6 w-6" />, label: 'Courses Published', value: '200+' },
    { icon: <ChartBarIcon className="h-6 w-6" />, label: 'Success Rate', value: '95%' },
  ];

  const features = [
    'Premium technical content',
    'Multiple revenue streams',
    'Global audience reach',
    'Automated monetization',
    'Analytics dashboard',
    '24/7 support'
  ];

  return (
    <div className="relative overflow-hidden bg-gradient-to-br from-gray-50 to-white dark:from-gray-900 dark:to-gray-800">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5 dark:opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000000' fill-opacity='0.1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          backgroundSize: '30px 30px'
        }}></div>
      </div>

      <div className="container-custom relative py-16 md:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Column - Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-primary-100 dark:bg-primary-900 text-primary-700 dark:text-primary-300 mb-6">
              <span className="text-sm font-semibold">🔥 Trending in 2026</span>
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight dark:text-white">
              <span className="gradient-text">Monetize Your </span>
              <br />
              <span className="text-gray-900 dark:text-white">Technical Expertise</span>
            </h1>

            <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-2xl">
              Join thousands of developers earning passive income through our platform.
              Create premium content, sell courses, and leverage multiple revenue streams
              to build your tech empire.
            </p>

            {/* Feature List */}
            <div className="grid grid-cols-2 gap-4 mb-8">
              {features.map((feature, index) => (
                <div key={index} className="flex items-center space-x-2">
                  <div className="h-6 w-6 rounded-full bg-green-100 dark:bg-green-900 flex items-center justify-center">
                    <svg className="h-3 w-3 text-green-600 dark:text-green-400" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <span className="text-gray-700 dark:text-gray-300">{feature}</span>
                </div>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 mb-12">
              <Link
                to="/signup"
                className="btn-primary flex items-center justify-center space-x-2 group"
              >
                <span>Start Earning Today</span>
                <ArrowRightIcon className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                to="/demo"
                className="px-8 py-3 border-2 border-gray-300 dark:border-gray-700 rounded-lg font-semibold text-gray-700 dark:text-gray-300 hover:border-primary-500 hover:text-primary-600 dark:hover:text-primary-400 transition-colors flex items-center justify-center"
              >
                Watch Demo
              </Link>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {stats.map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-white dark:bg-gray-800 p-4 rounded-xl shadow-md card-hover"
                >
                  <div className="flex items-center space-x-3">
                    <div className="p-2 rounded-lg bg-primary-100 dark:bg-primary-900 text-primary-600 dark:text-primary-400">
                      {stat.icon}
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-gray-900 dark:text-white">{stat.value}</div>
                      <div className="text-sm text-gray-500 dark:text-gray-400">{stat.label}</div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right Column - Illustration */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="relative"
          >
            {/* Main Card */}
            <div className="relative bg-white dark:bg-gray-800 rounded-2xl shadow-2xl p-8 transform rotate-2">
              {/* Revenue Chart */}
              <div className="mb-8">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Revenue Growth</h3>
                  <span className="px-3 py-1 bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-300 rounded-full text-sm font-medium">
                    +45% YoY
                  </span>
                </div>
                <div className="h-48 bg-gradient-to-r from-primary-50 to-blue-50 dark:from-gray-700 dark:to-gray-600 rounded-lg p-4">
                  {/* Chart Bars */}
                  <div className="flex items-end h-full space-x-2">
                    {[40, 60, 75, 85, 92, 100].map((height, index) => (
                      <div
                        key={index}
                        className="flex-1 bg-gradient-to-t from-primary-500 to-primary-400 rounded-t-lg transition-all duration-300 hover:opacity-80"
                        style={{ height: `${height}%` }}
                      >
                        <div className="text-xs text-center text-white mt-1">
                          {['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'][index]}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Revenue Sources */}
              <div className="mb-8">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Revenue Sources</h3>
                <div className="space-y-3">
                  {[
                    { name: 'Subscriptions', amount: '$12.5K', percentage: 45, color: 'bg-primary-500' },
                    { name: 'Courses', amount: '$8.5K', percentage: 30, color: 'bg-blue-500' },
                    { name: 'Ads', amount: '$4.5K', percentage: 16, color: 'bg-green-500' },
                    { name: 'Affiliates', amount: '$2.5K', percentage: 9, color: 'bg-purple-500' },
                  ].map((source, index) => (
                    <div key={index} className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <div className={`h-3 w-3 rounded-full ${source.color}`}></div>
                        <span className="text-gray-700 dark:text-gray-300">{source.name}</span>
                      </div>
                      <div className="flex items-center space-x-4">
                        <div className="w-32 h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                          <div
                            className={`h-full ${source.color} rounded-full`}
                            style={{ width: `${source.percentage}%` }}
                          ></div>
                        </div>
                        <span className="font-semibold text-gray-900 dark:text-white">{source.amount}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* User Activity */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Live Activity</h3>
                <div className="flex items-center justify-between">
                  <div className="flex -space-x-2">
                    {[1, 2, 3, 4, 5].map((i) => (
                      <div
                        key={i}
                        className="h-10 w-10 rounded-full border-2 border-white dark:border-gray-800 bg-gradient-to-r from-primary-400 to-primary-600"
                      ></div>
                    ))}
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-bold text-gray-900 dark:text-white">256</div>
                    <div className="text-sm text-gray-500 dark:text-gray-400">Active Purchases</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Floating Elements */}
            <div className="absolute -top-6 -left-6 bg-yellow-100 dark:bg-yellow-900 text-yellow-800 dark:text-yellow-300 px-4 py-2 rounded-full shadow-lg animate-pulse-slow">
              <div className="flex items-center space-x-2">
                <span>💰</span>
                <span className="font-semibold">$500 Avg. Monthly</span>
              </div>
            </div>

            <div className="absolute -bottom-6 -right-6 bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-300 px-4 py-2 rounded-full shadow-lg">
              <div className="flex items-center space-x-2">
                <span>🚀</span>
                <span className="font-semibold">15% MoM Growth</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default EnhancedHeroSection;