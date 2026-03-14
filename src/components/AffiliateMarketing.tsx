import React, { useState } from 'react';
import {
  LinkIcon,
  ShareIcon,
  CurrencyDollarIcon,
  ChartBarIcon,
  DocumentDuplicateIcon,
  QrCodeIcon,
  ArrowTopRightOnSquareIcon,
  UserGroupIcon
} from '@heroicons/react/24/outline';
import { motion } from 'framer-motion';

const AffiliateMarketing: React.FC = () => {
  const [activeTab, setActiveTab] = useState('products');
  const [copiedLink, setCopiedLink] = useState<string | null>(null);

  const affiliateProducts = [
    {
      id: '1',
      name: 'DigitalOcean Cloud',
      category: 'Cloud Hosting',
      commission: 15,
      monthlyEarnings: 630,
      sales: 42,
      avgCommission: 15,
      link: 'https://m.do.co/c/techprofithub123',
      description: 'Developer-friendly cloud infrastructure',
      icon: '☁️',
      color: 'bg-blue-100 text-blue-800',
    },
    {
      id: '2',
      name: 'GitHub Copilot',
      category: 'Developer Tools',
      commission: 20,
      monthlyEarnings: 280,
      sales: 28,
      avgCommission: 10,
      link: 'https://github.com/copilot?ref=techprofithub',
      description: 'AI pair programmer for developers',
      icon: '🤖',
      color: 'bg-purple-100 text-purple-800',
    },
    {
      id: '3',
      name: 'Namecheap Domains',
      category: 'Domains',
      commission: 10,
      monthlyEarnings: 425,
      sales: 85,
      avgCommission: 5,
      link: 'https://namecheap.partnerlinks.io/techprofithub',
      description: 'Affordable domain registration',
      icon: '🌐',
      color: 'bg-green-100 text-green-800',
    },
    {
      id: '4',
      name: 'AWS Credits',
      category: 'Cloud Services',
      commission: 12,
      monthlyEarnings: 372,
      sales: 31,
      avgCommission: 12,
      link: 'https://aws.amazon.com/?ref=techprofithub',
      description: 'Cloud computing credits',
      icon: '⚡',
      color: 'bg-orange-100 text-orange-800',
    },
    {
      id: '5',
      name: 'JetBrains IDEs',
      category: 'Development',
      commission: 18,
      monthlyEarnings: 540,
      sales: 30,
      avgCommission: 18,
      link: 'https://jetbrains.com/?ref=techprofithub',
      description: 'Professional development tools',
      icon: '💻',
      color: 'bg-red-100 text-red-800',
    },
    {
      id: '6',
      name: 'Figma Pro',
      category: 'Design Tools',
      commission: 25,
      monthlyEarnings: 375,
      sales: 15,
      avgCommission: 25,
      link: 'https://figma.com/?ref=techprofithub',
      description: 'Collaborative design platform',
      icon: '🎨',
      color: 'bg-pink-100 text-pink-800',
    },
  ];

  const affiliateStats = [
    { label: 'Total Earnings', value: '$2,622', change: '+18%', icon: <CurrencyDollarIcon className="h-6 w-6" /> },
    { label: 'Active Products', value: '24', change: '+4', icon: <LinkIcon className="h-6 w-6" /> },
    { label: 'Conversion Rate', value: '3.8%', change: '+0.4%', icon: <ChartBarIcon className="h-6 w-6" /> },
    { label: 'Total Clicks', value: '12.5K', change: '+1.2K', icon: <UserGroupIcon className="h-6 w-6" /> },
  ];

  const referralLinks = [
    {
      id: '1',
      name: 'Main Affiliate Link',
      url: 'https://techprofithub.com/ref/yourusername',
      clicks: 2450,
      conversions: 89,
      earnings: 1245,
    },
    {
      id: '2',
      name: 'Course Promotion',
      url: 'https://techprofithub.com/courses/ref/yourusername',
      clicks: 1560,
      conversions: 45,
      earnings: 890,
    },
    {
      id: '3',
      name: 'Article Deep Link',
      url: 'https://techprofithub.com/articles/ref/yourusername',
      clicks: 890,
      conversions: 22,
      earnings: 487,
    },
  ];

  const tabs = [
    { id: 'products', name: 'Products', count: affiliateProducts.length },
    { id: 'links', name: 'Links', count: referralLinks.length },
    { id: 'analytics', name: 'Analytics' },
    { id: 'payouts', name: 'Payouts' },
  ];

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedLink(id);
    setTimeout(() => setCopiedLink(null), 2000);
  };

  const getQrCode = (url: string) => {
    return `https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${encodeURIComponent(url)}`;
  };

  return (
    <div className="bg-white rounded-2xl shadow-lg p-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Affiliate Marketing</h2>
          <p className="text-gray-600">Earn commissions by promoting quality products</p>
        </div>
        <div className="mt-4 md:mt-0 flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-full">
          <CurrencyDollarIcon className="h-5 w-5" />
          <span className="font-semibold">$2,622 Earned This Month</span>
        </div>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {affiliateStats.map((stat, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="bg-gradient-to-br from-gray-50 to-white p-6 rounded-xl border border-gray-200"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 rounded-lg bg-primary-100 text-primary-600">
                {stat.icon}
              </div>
              <span className="px-2 py-1 bg-green-100 text-green-800 rounded-full text-sm">
                {stat.change}
              </span>
            </div>
            <div className="text-2xl font-bold text-gray-900">{stat.value}</div>
            <div className="text-gray-600">{stat.label}</div>
          </motion.div>
        ))}
      </div>

      {/* Tabs */}
      <div className="mb-8">
        <div className="border-b border-gray-200">
          <nav className="flex space-x-8">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`py-3 px-1 border-b-2 font-medium text-sm transition-colors ${
                  activeTab === tab.id
                    ? 'border-primary-500 text-primary-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                <div className="flex items-center space-x-2">
                  <span>{tab.name}</span>
                  {tab.count && (
                    <span className="px-2 py-0.5 bg-gray-100 rounded-full text-xs">
                      {tab.count}
                    </span>
                  )}
                </div>
              </button>
            ))}
          </nav>
        </div>
      </div>

      {/* Products Tab */}
      {activeTab === 'products' && (
        <div className="space-y-6">
          {affiliateProducts.map((product) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="border border-gray-200 rounded-xl p-6 hover:border-primary-300 transition-colors"
            >
              <div className="flex flex-col lg:flex-row lg:items-center justify-between">
                {/* Product Info */}
                <div className="flex items-start space-x-4 mb-6 lg:mb-0">
                  <div className="flex-shrink-0">
                    <div className={`h-16 w-16 rounded-xl flex items-center justify-center text-2xl ${product.color}`}>
                      {product.icon}
                    </div>
                  </div>
                  <div>
                    <div className="flex items-center space-x-3 mb-2">
                      <h3 className="text-lg font-semibold text-gray-900">{product.name}</h3>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${product.color}`}>
                        {product.category}
                      </span>
                    </div>
                    <p className="text-gray-600 mb-3">{product.description}</p>
                    <div className="flex items-center space-x-4">
                      <div className="flex items-center space-x-1">
                        <CurrencyDollarIcon className="h-4 w-4 text-gray-400" />
                        <span className="text-sm font-medium text-gray-900">
                          {product.commission}% Commission
                        </span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <ChartBarIcon className="h-4 w-4 text-gray-400" />
                        <span className="text-sm text-gray-600">
                          {product.sales} sales this month
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Earnings & Actions */}
                <div className="flex flex-col items-end">
                  <div className="mb-4 text-right">
                    <div className="text-2xl font-bold text-gray-900">
                      ${product.monthlyEarnings}
                    </div>
                    <div className="text-sm text-gray-600">Monthly Earnings</div>
                  </div>
                  <div className="flex space-x-3">
                    <button
                      onClick={() => copyToClipboard(product.link, product.id)}
                      className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg text-sm font-medium hover:border-primary-500 hover:text-primary-600 transition-colors flex items-center space-x-2"
                    >
                      <DocumentDuplicateIcon className="h-4 w-4" />
                      <span>
                        {copiedLink === product.id ? 'Copied!' : 'Copy Link'}
                      </span>
                    </button>
                    <a
                      href={product.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-4 py-2 bg-primary-600 text-white rounded-lg text-sm font-medium hover:bg-primary-700 transition-colors flex items-center space-x-2"
                    >
                      <ArrowTopRightOnSquareIcon className="h-4 w-4" />
                      <span>Visit</span>
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}

      {/* Links Tab */}
      {activeTab === 'links' && (
        <div className="space-y-6">
          {referralLinks.map((link) => (
            <div key={link.id} className="border border-gray-200 rounded-xl p-6">
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center">
                <div className="mb-6 md:mb-0">
                  <h3 className="font-semibold text-gray-900 mb-2">{link.name}</h3>
                  <div className="flex items-center space-x-2">
                    <LinkIcon className="h-4 w-4 text-gray-400" />
                    <code className="text-sm bg-gray-100 px-3 py-1 rounded">
                      {link.url}
                    </code>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-6">
                  <div className="text-center">
                    <div className="text-xl font-bold text-gray-900">{link.clicks}</div>
                    <div className="text-sm text-gray-600">Clicks</div>
                  </div>
                  <div className="text-center">
                    <div className="text-xl font-bold text-gray-900">{link.conversions}</div>
                    <div className="text-sm text-gray-600">Conversions</div>
                  </div>
                  <div className="text-center">
                    <div className="text-xl font-bold text-gray-900">${link.earnings}</div>
                    <div className="text-sm text-gray-600">Earnings</div>
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-6 border-t border-gray-200">
                <div className="flex flex-col md:flex-row justify-between items-center">
                  <div className="flex items-center space-x-4">
                    <button
                      onClick={() => copyToClipboard(link.url, link.id)}
                      className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:border-primary-500 hover:text-primary-600 transition-colors flex items-center space-x-2"
                    >
                      <DocumentDuplicateIcon className="h-4 w-4" />
                      <span>Copy Link</span>
                    </button>
                    <a
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:border-primary-500 hover:text-primary-600 transition-colors flex items-center space-x-2"
                    >
                      <ArrowTopRightOnSquareIcon className="h-4 w-4" />
                      <span>Test Link</span>
                    </a>
                  </div>
                  <div className="mt-4 md:mt-0">
                    <div className="flex items-center space-x-2">
                      <QrCodeIcon className="h-5 w-5 text-gray-400" />
                      <span className="text-sm text-gray-600">QR Code:</span>
                      <img
                        src={getQrCode(link.url)}
                        alt="QR Code"
                        className="h-10 w-10 rounded border"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Analytics Tab */}
      {activeTab === 'analytics' && (
        <div className="space-y-8">
          {/* Top Products Chart */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Top Performing Products</h3>
            <div className="space-y-4">
              {affiliateProducts
                .sort((a, b) => b.monthlyEarnings - a.monthlyEarnings)
                .slice(0, 5)
                .map((product, index) => (
                  <div key={product.id} className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="text-lg">{product.icon}</div>
                      <div>
                        <div className="font-medium text-gray-900">{product.name}</div>
                        <div className="text-sm text-gray-600">{product.category}</div>
                      </div>
                    </div>
                    <div className="flex items-center space-x-6">
                      <div className="w-32 h-2 bg-gray-200 rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${(product.monthlyEarnings / 630) * 100}%` }}
                          transition={{ delay: index * 0.1, duration: 1 }}
                          className="h-full bg-gradient-to-r from-green-500 to-emerald-500 rounded-full"
                        />
                      </div>
                      <div className="text-right">
                        <div className="font-bold text-gray-900">${product.monthlyEarnings}</div>
                        <div className="text-sm text-gray-600">{product.commission}% comm</div>
                      </div>
                    </div>
                  </div>
                ))}
            </div>
          </div>

          {/* Performance Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl">
              <div className="text-3xl font-bold text-gray-900 mb-2">4.2%</div>
              <div className="text-gray-700 font-medium">Average Commission Rate</div>
              <div className="text-sm text-gray-600 mt-2">Across all products</div>
            </div>
            <div className="p-6 bg-gradient-to-br from-green-50 to-green-100 rounded-xl">
              <div className="text-3xl font-bold text-gray-900 mb-2">$87.40</div>
              <div className="text-gray-700 font-medium">Average Sale Value</div>
              <div className="text-sm text-gray-600 mt-2">Per conversion</div>
            </div>
            <div className="p-6 bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl">
              <div className="text-3xl font-bold text-gray-900 mb-2">28 days</div>
              <div className="text-gray-700 font-medium">Average Cookie Duration</div>
              <div className="text-sm text-gray-600 mt-2">For tracking conversions</div>
            </div>
          </div>
        </div>
      )}

      {/* Payouts Tab */}
      {activeTab === 'payouts' && (
        <div className="space-y-6">
          <div className="p-6 bg-gradient-to-r from-primary-50 to-blue-50 rounded-xl">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-lg font-semibold text-gray-900">Next Payout</h3>
                <p className="text-gray-600">Scheduled for March 31, 2026</p>
              </div>
              <div className="text-right">
                <div className="text-3xl font-bold text-primary-600">$2,622</div>
                <div className="text-sm text-gray-600">Available Balance</div>
              </div>
            </div>
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="btn-primary">Request Payout</button>
              <button className="px-6 py-3 border border-gray-300 rounded-lg text-gray-700 hover:border-primary-500 hover:text-primary-600">
                View Payment History
              </button>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-gray-900">Recent Payouts</h3>
            {[
              { date: 'Feb 28, 2026', amount: 2345, method: 'PayPal', status: 'Paid' },
              { date: 'Jan 31, 2026', amount: 1987, method: 'Bank Transfer', status: 'Paid' },
              { date: 'Dec 31, 2025', amount: 2156, method: 'PayPal', status: 'Paid' },
            ].map((payout, index) => (
              <div key={index} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                <div>
                  <div className="font-medium text-gray-900">{payout.date}</div>
                  <div className="text-sm text-gray-600">{payout.method}</div>
                </div>
                <div className="text-right">
                  <div className="text-xl font-bold text-gray-900">${payout.amount}</div>
                  <div className="text-sm text-green-600">{payout.status}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Promotion Tips */}
      <div className="mt-8 p-6 bg-gradient-to-r from-gray-900 to-gray-800 rounded-xl text-white">
        <div className="flex items-center space-x-3 mb-6">
          <ShareIcon className="h-8 w-8 text-primary-400" />
          <div>
            <h4 className="text-xl font-semibold">Promotion Tips</h4>
            <p className="text-gray-300">Maximize your affiliate earnings</p>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-4 bg-gray-800 rounded-lg">
            <div className="font-medium mb-2">Content Integration</div>
            <p className="text-gray-300 text-sm">
              Naturally integrate affiliate links within your tutorials and articles
            </p>
          </div>
          <div className="p-4 bg-gray-800 rounded-lg">
            <div className="font-medium mb-2">Social Promotion</div>
            <p className="text-gray-300 text-sm">
              Share on Twitter, LinkedIn, and developer communities
            </p>
          </div>
          <div className="p-4 bg-gray-800 rounded-lg">
            <div className="font-medium mb-2">Email Marketing</div>
            <p className="text-gray-300 text-sm">
              Include affiliate links in newsletters and course announcements
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AffiliateMarketing;