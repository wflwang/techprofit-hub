import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import EnhancedNavbar from '../components/EnhancedNavbar';
import SubscriptionModal from '../components/SubscriptionModal';
import Footer from '../components/Footer';
import { 
  CurrencyDollarIcon, 
  ChartBarIcon, 
  GlobeAltIcon,
  ShieldCheckIcon,
  RocketLaunchIcon,
  UserGroupIcon,
  CheckCircleIcon,
  ArrowRightIcon
} from '@heroicons/react/24/outline';
import { useAppContext } from '../contexts/AppContext';

const EnhancedHome: React.FC = () => {
  const { 
    user, 
    isAuthenticated, 
    toggleSubscriptionModal,
    addNotification,
    simulateTransaction 
  } = useAppContext();
  
  const [showFeatures, setShowFeatures] = useState(false);
  const [activeFeatureIndex, setActiveFeatureIndex] = useState<number | null>(null);

  const features = [
    {
      icon: <CurrencyDollarIcon className="h-8 w-8" />,
      title: 'Multiple Revenue Streams',
      description: 'Combine subscriptions, ads, courses, and affiliate marketing for maximum earnings',
      details: 'Access 4 different monetization methods that can work simultaneously. Our platform automatically optimizes revenue distribution based on your content and audience.',
    },
    {
      icon: <ChartBarIcon className="h-8 w-8" />,
      title: 'Real-time Analytics',
      description: 'Track performance, optimize strategies, and maximize your revenue potential',
      details: 'Advanced analytics dashboard with AI-powered insights. Get recommendations on how to increase your earnings based on real user data.',
    },
    {
      icon: <GlobeAltIcon className="h-8 w-8" />,
      title: 'Global Audience',
      description: 'Reach developers worldwide with multi-language support and localized content',
      details: 'Automatic translation, currency conversion, and localized pricing. Connect with developers in over 150 countries.',
    },
    {
      icon: <ShieldCheckIcon className="h-8 w-8" />,
      title: 'Secure Payments',
      description: 'Enterprise-grade security with PCI compliance and fraud protection',
      details: 'Bank-level security with end-to-end encryption. Multiple payment gateways supported with automatic tax calculation.',
    },
    {
      icon: <RocketLaunchIcon className="h-8 w-8" />,
      title: 'Automated Scaling',
      description: 'Grow your revenue without increasing workload through smart automation',
      details: 'Automated content distribution, pricing optimization, and audience targeting. Scale from 0 to 100K users without additional work.',
    },
    {
      icon: <UserGroupIcon className="h-8 w-8" />,
      title: 'Community Network',
      description: 'Connect with other creators, share insights, and collaborate on projects',
      details: 'Join our exclusive creator community. Get mentorship, collaborate on projects, and access shared resources.',
    },
  ];

  const pricingPlans = [
    {
      name: 'Free',
      price: 0,
      description: 'Perfect for getting started',
      features: [
        'Up to 10 articles',
        'Basic analytics',
        'Community access',
        'Email support',
      ],
      popular: false,
    },
    {
      name: 'Starter',
      price: 19,
      description: 'For growing creators',
      features: [
        'Unlimited articles',
        'Advanced analytics',
        'Ad integration',
        'Priority support',
        'Course creation',
      ],
      popular: true,
    },
    {
      name: 'Professional',
      price: 49,
      description: 'For serious creators',
      features: [
        'Everything in Starter',
        'Affiliate program',
        'API access',
        'Custom domain',
        'Team collaboration',
        'Dedicated account manager',
      ],
      popular: false,
    },
    {
      name: 'Enterprise',
      price: 199,
      description: 'For organizations',
      features: [
        'Everything in Professional',
        'White-label solution',
        'Custom contracts',
        'SLA guarantees',
        'Advanced security',
        '24/7 phone support',
      ],
      popular: false,
    },
  ];

  const handleFeatureClick = (index: number) => {
    setActiveFeatureIndex(activeFeatureIndex === index ? null : index);
  };

  const handleGetStartedClick = () => {
    if (isAuthenticated) {
      toggleSubscriptionModal();
    } else {
      addNotification({
        title: 'Get Started',
        message: 'Please sign up or login to access all features',
        type: 'info',
      });
      // In a real app, this would redirect to signup
    }
  };

  const handlePlanSelect = (planName: string) => {
    if (!isAuthenticated) {
      addNotification({
        title: 'Authentication Required',
        message: 'Please login or sign up to select a plan',
        type: 'warning',
      });
      return;
    }

    toggleSubscriptionModal();
    
    addNotification({
      title: 'Plan Selected',
      message: `You've selected the ${planName} plan. Proceed to checkout?`,
      type: 'success',
    });

    // Simulate a transaction
    const price = pricingPlans.find(p => p.name === planName)?.price || 0;
    if (price > 0) {
      simulateTransaction({
        amount: price,
        type: 'subscription',
        description: `${planName} Plan Subscription`,
      });
    }
  };

  const handleSeeMoreFeatures = () => {
    setShowFeatures(true);
    addNotification({
      title: 'Features Expanded',
      message: 'Now showing all available features with detailed information',
      type: 'info',
    });
  };

  return (
    <>
      <Helmet>
        <title>TechProfitHub - Monetize Your Technical Skills</title>
        <meta name="description" content="Turn your technical expertise into sustainable income. Join thousands of developers earning through subscriptions, courses, ads, and affiliate marketing." />
        <meta name="keywords" content="tech monetization, developer income, programming courses, affiliate marketing, ad revenue, subscription platform" />
        <meta property="og:title" content="TechProfitHub - Monetize Your Technical Skills" />
        <meta property="og:description" content="Earn passive income by sharing your technical knowledge with a global audience." />
        <meta property="og:type" content="website" />
        <link rel="canonical" href="https://techprofithub.com" />
      </Helmet>

      <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
        <EnhancedNavbar />
        
        <main>
          <EnhancedHeroSection />

          {/* Features Section */}
          <section className="py-16 bg-white dark:bg-gray-800">
            <div className="container-custom">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="text-center mb-12"
              >
                <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
                  Everything You Need to <span className="gradient-text">Earn More</span>
                </h2>
                <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
                  A complete platform designed specifically for tech professionals
                  to monetize their skills effectively.
                </p>
              </motion.div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {features.map((feature, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    onClick={() => handleFeatureClick(index)}
                    className={`bg-gray-50 dark:bg-gray-700 p-6 rounded-2xl border border-gray-200 dark:border-gray-600 transition-all duration-300 cursor-pointer ${
                      activeFeatureIndex === index 
                        ? 'border-primary-500 dark:border-primary-400 shadow-lg scale-[1.02]' 
                        : 'hover:border-primary-300 dark:hover:border-primary-500 hover:shadow-md'
                    }`}
                  >
                    <div className="p-3 rounded-xl bg-primary-100 dark:bg-primary-900 text-primary-600 dark:text-primary-400 w-fit mb-4">
                      {feature.icon}
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
                      {feature.title}
                    </h3>
                    <p className="text-gray-600 dark:text-gray-300 mb-4">
                      {feature.description}
                    </p>
                    
                    {activeFeatureIndex === index && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="overflow-hidden"
                      >
                        <div className="pt-4 border-t border-gray-200 dark:border-gray-600">
                          <p className="text-sm text-gray-500 dark:text-gray-400">
                            {feature.details}
                          </p>
                          <button className="mt-4 text-sm text-primary-600 dark:text-primary-400 font-medium flex items-center">
                            Learn more
                            <ArrowRightIcon className="ml-1 h-4 w-4" />
                          </button>
                        </div>
                      </motion.div>
                    )}
                  </motion.div>
                ))}
              </div>

              <div className="text-center mt-12">
                <button
                  onClick={handleSeeMoreFeatures}
                  className="inline-flex items-center px-6 py-3 bg-primary-600 text-white rounded-lg font-semibold hover:bg-primary-700 transition-colors"
                >
                  {showFeatures ? 'Hide Details' : 'See All Features'}
                  <ArrowRightIcon className="ml-2 h-5 w-5" />
                </button>
              </div>
            </div>
          </section>

          {/* Content Section */}
          <EnhancedContentShowcase />

          {/* Monetization Dashboard Preview */}
          <section className="py-16 bg-gradient-to-b from-white to-gray-50 dark:from-gray-800 dark:to-gray-900">
            <div className="container-custom">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="text-center mb-12"
              >
                <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
                  <span className="gradient-text">Complete Monetization</span> Dashboard
                </h2>
                <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
                  Manage all your revenue streams from one centralized dashboard with
                  real-time analytics and optimization tools.
                </p>
              </motion.div>

              <div className="space-y-8">
                <EnhancedRevenueDashboard />
                
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  <EnhancedPaymentIntegration />
                  <EnhancedAdMonetization />
                </div>

                <EnhancedAffiliateMarketing />
              </div>
            </div>
          </section>

          {/* Pricing Section */}
          <section className="py-20 bg-gray-50 dark:bg-gray-900">
            <div className="container-custom">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="text-center mb-16"
              >
                <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
                  Simple, Transparent <span className="gradient-text">Pricing</span>
                </h2>
                <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
                  Choose the plan that fits your goals. All plans include core features.
                </p>
              </motion.div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                {pricingPlans.map((plan, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className={`bg-white dark:bg-gray-800 rounded-2xl p-8 border-2 transition-all duration-300 ${
                      plan.popular
                        ? 'border-primary-500 dark:border-primary-400 shadow-xl scale-105'
                        : 'border-gray-200 dark:border-gray-700 hover:border-primary-300 dark:hover:border-primary-500 hover:shadow-lg'
                    }`}
                  >
                    {plan.popular && (
                      <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                        <span className="bg-primary-600 text-white px-4 py-1 rounded-full text-sm font-semibold">
                          Most Popular
                        </span>
                      </div>
                    )}

                    <div className="text-center mb-8">
                      <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                        {plan.name}
                      </h3>
                      <div className="flex items-baseline justify-center mb-4">
                        <span className="text-4xl font-bold text-gray-900 dark:text-white">
                          ${plan.price}
                        </span>
                        <span className="text-gray-600 dark:text-gray-400 ml-2">
                          /month
                        </span>
                      </div>
                      <p className="text-gray-600 dark:text-gray-300">
                        {plan.description}
                      </p>
                    </div>

                    <ul className="space-y-3 mb-8">
                      {plan.features.map((feature, idx) => (
                        <li key={idx} className="flex items-center">
                          <CheckCircleIcon className="h-5 w-5 text-green-500 mr-3" />
                          <span className="text-gray-700 dark:text-gray-300">
                            {feature}
                          </span>
                        </li>
                      ))}
                    </ul>

                    <button
                      onClick={() => handlePlanSelect(plan.name)}
                      className={`w-full py-3 rounded-lg font-semibold transition-colors ${
                        plan.popular
                          ? 'bg-primary-600 text-white hover:bg-primary-700'
                          : 'bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-white hover:bg-gray-200 dark:hover:bg-gray-600'
                      }`}
                    >
                      {plan.price === 0 ? 'Get Started' : 'Choose Plan'}
                    </button>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>

          {/* CTA Section */}
          <section className="py-20 bg-gradient-to-r from-primary-600 to-blue-700 dark:from-primary-700 dark:to-blue-800">
            <div className="container-custom text-center">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
              >
                <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
                  Start Earning from Your Technical Skills Today
                </h2>
                <p className="text-xl text-primary-100 mb-10 max-w-3xl mx-auto">
                  Join 50,000+ developers who are already monetizing their expertise
                  through our platform. No technical setup required.
                </p>
                
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <button
                    onClick={handleGetStartedClick}
                    className="bg-white text-primary-600 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-gray-100 transition-colors shadow-lg hover:shadow-xl transform hover:-translate-y-1 duration-300"
                  >
                    Get Started Free
                  </button>
                  <button
                    onClick={() => {
                      if (user) {
                        toggleSubscriptionModal();
                      } else {
                        addNotification({
                          title: 'Schedule Demo',
                          message: 'Please login to schedule a personalized demo',
                          type: 'info',
                        });
                      }
                    }}
                    className="bg-transparent border-2 border-white text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-white hover:text-primary-600 transition-colors"
                  >
                    Schedule Demo
                  </button>
                </div>

                <div className="mt-12 text-primary-100">
                  <div className="flex flex-wrap justify-center gap-8">
                    <div className="text-center">
                      <div className="text-3xl font-bold">50K+</div>
                      <div className="text-sm">Active Creators</div>
                    </div>
                    <div className="text-center">
                      <div className="text-3xl font-bold">$25M+</div>
                      <div className="text-sm">Total Earnings</div>
                    </div>
                    <div className="text-center">
                      <div className="text-3xl font-bold">150+</div>
                      <div className="text-sm">Countries</div>
                    </div>
                    <div className="text-center">
                      <div className="text-3xl font-bold">4.9/5</div>
                      <div className="text-sm">Satisfaction Rating</div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </section>
        </main>

        <Footer />
      </div>

      <SubscriptionModal />
    </>
  );
};

export default EnhancedHome;