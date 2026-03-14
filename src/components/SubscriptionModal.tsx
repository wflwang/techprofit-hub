import React, { useState } from 'react';
import { XMarkIcon, CheckCircleIcon, CreditCardIcon, ShieldCheckIcon } from '@heroicons/react/24/outline';
import { useAppContext } from '../contexts/AppContext';

const SubscriptionModal: React.FC = () => {
  const { isSubscriptionModalOpen, toggleSubscriptionModal, simulateTransaction, addNotification } = useAppContext();
  const [selectedPlan, setSelectedPlan] = useState('Starter');
  const [paymentMethod, setPaymentMethod] = useState('credit');
  const [isProcessing, setIsProcessing] = useState(false);
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'annual'>('monthly');

  const plans = [
    {
      name: 'Starter',
      monthlyPrice: 19,
      annualPrice: 190, // 2 months free
      description: 'Perfect for individual creators',
      features: [
        'Unlimited articles',
        'Advanced analytics',
        'Ad integration',
        'Course creation',
        'Priority support',
      ],
    },
    {
      name: 'Professional',
      monthlyPrice: 49,
      annualPrice: 490, // 2 months free
      description: 'For serious content creators',
      features: [
        'Everything in Starter',
        'Affiliate program',
        'API access',
        'Custom domain',
        'Team collaboration',
        'Dedicated support',
      ],
    },
    {
      name: 'Enterprise',
      monthlyPrice: 199,
      annualPrice: 1990, // 2 months free
      description: 'For organizations',
      features: [
        'Everything in Professional',
        'White-label solution',
        'Custom contracts',
        'SLA guarantees',
        'Advanced security',
        '24/7 phone support',
      ],
    },
  ];

  const paymentMethods = [
    { id: 'credit', name: 'Credit Card', icon: '💳' },
    { id: 'paypal', name: 'PayPal', icon: '🏦' },
    { id: 'crypto', name: 'Cryptocurrency', icon: '₿' },
    { id: 'bank', name: 'Bank Transfer', icon: '🏛️' },
  ];

  const selectedPlanData = plans.find(plan => plan.name === selectedPlan);
  const price = billingCycle === 'monthly' 
    ? selectedPlanData?.monthlyPrice || 0 
    : selectedPlanData?.annualPrice || 0;

  const handleSubscribe = async () => {
    if (!selectedPlanData) return;

    setIsProcessing(true);

    // 模拟API调用
    await new Promise(resolve => setTimeout(resolve, 1500));

    // 记录交易
    simulateTransaction({
      amount: price,
      type: 'subscription',
      description: `${selectedPlan} Plan (${billingCycle})`,
    });

    addNotification({
      title: 'Subscription Successful!',
      message: `You are now subscribed to the ${selectedPlan} plan. Welcome to TechProfitHub Pro!`,
      type: 'success',
    });

    setIsProcessing(false);
    toggleSubscriptionModal();
  };

  const handleClose = () => {
    if (!isProcessing) {
      toggleSubscriptionModal();
    }
  };

  if (!isSubscriptionModalOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      <div className="flex min-h-screen items-center justify-center p-4">
        {/* Backdrop */}
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 transition-opacity"
          onClick={handleClose}
        />

        {/* Modal */}
        <div className="relative bg-white dark:bg-gray-800 rounded-2xl shadow-xl w-full max-w-4xl overflow-hidden">
          {/* Header */}
          <div className="px-8 py-6 border-b border-gray-200 dark:border-gray-700">
            <div className="flex justify-between items-center">
              <div>
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                  Upgrade Your Plan
                </h2>
                <p className="text-gray-600 dark:text-gray-300 mt-1">
                  Choose the perfect plan for your needs
                </p>
              </div>
              <button
                onClick={handleClose}
                disabled={isProcessing}
                className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors disabled:opacity-50"
              >
                <XMarkIcon className="h-6 w-6 text-gray-700 dark:text-gray-300" />
              </button>
            </div>
          </div>

          <div className="p-8">
            {/* Billing Cycle Toggle */}
            <div className="mb-8">
              <div className="flex justify-center">
                <div className="inline-flex rounded-lg border border-gray-200 dark:border-gray-700 p-1">
                  <button
                    onClick={() => setBillingCycle('monthly')}
                    className={`px-6 py-2 rounded-md transition-colors ${
                      billingCycle === 'monthly'
                        ? 'bg-primary-600 text-white'
                        : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                    }`}
                  >
                    Monthly Billing
                  </button>
                  <button
                    onClick={() => setBillingCycle('annual')}
                    className={`px-6 py-2 rounded-md transition-colors ${
                      billingCycle === 'annual'
                        ? 'bg-primary-600 text-white'
                        : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                    }`}
                  >
                    Annual Billing <span className="ml-1 text-xs bg-green-500 text-white px-2 py-0.5 rounded-full">Save 16%</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Plans */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              {plans.map((plan) => (
                <div
                  key={plan.name}
                  onClick={() => setSelectedPlan(plan.name)}
                  className={`border-2 rounded-xl p-6 cursor-pointer transition-all ${
                    selectedPlan === plan.name
                      ? 'border-primary-500 dark:border-primary-400 bg-primary-50 dark:bg-primary-900/20 shadow-lg'
                      : 'border-gray-200 dark:border-gray-700 hover:border-primary-300 dark:hover:border-primary-500 hover:shadow-md'
                  }`}
                >
                  <div className="mb-4">
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                      {plan.name}
                    </h3>
                    <p className="text-gray-600 dark:text-gray-300 text-sm mt-1">
                      {plan.description}
                    </p>
                  </div>

                  <div className="mb-6">
                    <div className="flex items-baseline">
                      <span className="text-3xl font-bold text-gray-900 dark:text-white">
                        ${billingCycle === 'monthly' ? plan.monthlyPrice : plan.annualPrice}
                      </span>
                      <span className="text-gray-600 dark:text-gray-400 ml-2">
                        /{billingCycle === 'monthly' ? 'month' : 'year'}
                      </span>
                    </div>
                    {billingCycle === 'annual' && (
                      <p className="text-sm text-green-600 dark:text-green-400 mt-1">
                        Save ${(plan.monthlyPrice * 12) - plan.annualPrice} per year
                      </p>
                    )}
                  </div>

                  <ul className="space-y-2">
                    {plan.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start">
                        <CheckCircleIcon className="h-5 w-5 text-green-500 mt-0.5 mr-2 flex-shrink-0" />
                        <span className="text-gray-700 dark:text-gray-300 text-sm">
                          {feature}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            {/* Payment Method */}
            <div className="mb-8">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                Payment Method
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {paymentMethods.map((method) => (
                  <button
                    key={method.id}
                    onClick={() => setPaymentMethod(method.id)}
                    className={`p-4 rounded-lg border-2 transition-all ${
                      paymentMethod === method.id
                        ? 'border-primary-500 dark:border-primary-400 bg-primary-50 dark:bg-primary-900/20'
                        : 'border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600'
                    }`}
                  >
                    <div className="flex flex-col items-center">
                      <span className="text-2xl mb-2">{method.icon}</span>
                      <span className="text-sm font-medium text-gray-900 dark:text-white">
                        {method.name}
                      </span>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Security Info */}
            <div className="bg-gray-50 dark:bg-gray-700 rounded-xl p-4 mb-8">
              <div className="flex items-center space-x-3">
                <ShieldCheckIcon className="h-6 w-6 text-green-600 dark:text-green-400" />
                <div>
                  <p className="text-sm text-gray-700 dark:text-gray-300">
                    <strong>Secure Payment:</strong> Your payment information is encrypted and secure. 
                    We never store your credit card details.
                  </p>
                </div>
              </div>
            </div>

            {/* Summary */}
            <div className="bg-gray-50 dark:bg-gray-700 rounded-xl p-6 mb-8">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                Order Summary
              </h3>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-600 dark:text-gray-300">
                    {selectedPlan} Plan
                  </span>
                  <span className="font-medium text-gray-900 dark:text-white">
                    ${price}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600 dark:text-gray-300">
                    Billing Cycle
                  </span>
                  <span className="font-medium text-gray-900 dark:text-white capitalize">
                    {billingCycle}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600 dark:text-gray-300">
                    Payment Method
                  </span>
                  <span className="font-medium text-gray-900 dark:text-white">
                    {paymentMethods.find(m => m.id === paymentMethod)?.name}
                  </span>
                </div>
                <div className="border-t border-gray-300 dark:border-gray-600 pt-3">
                  <div className="flex justify-between">
                    <span className="text-lg font-bold text-gray-900 dark:text-white">
                      Total
                    </span>
                    <span className="text-2xl font-bold text-primary-600 dark:text-primary-400">
                      ${price}
                    </span>
                  </div>
                  <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">
                    {billingCycle === 'monthly' ? 'Charged monthly' : 'Charged annually'}
                  </p>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={handleSubscribe}
                disabled={isProcessing}
                className="flex-1 bg-primary-600 text-white py-4 px-6 rounded-lg font-semibold text-lg hover:bg-primary-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
              >
                {isProcessing ? (
                  <>
                    <div className="h-5 w-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                    Processing...
                  </>
                ) : (
                  <>
                    <CreditCardIcon className="h-5 w-5 mr-2" />
                    Subscribe Now
                  </>
                )}
              </button>
              <button
                onClick={handleClose}
                disabled={isProcessing}
                className="px-6 py-4 border-2 border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg font-semibold hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors disabled:opacity-50"
              >
                Cancel
              </button>
            </div>

            {/* Guarantee */}
            <div className="mt-8 text-center">
              <div className="flex items-center justify-center space-x-2 text-gray-600 dark:text-gray-400">
                <CheckCircleIcon className="h-5 w-5 text-green-500" />
                <span className="text-sm">
                  30-day money-back guarantee • No setup fees • Cancel anytime
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SubscriptionModal;