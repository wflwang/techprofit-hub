import React, { useState } from 'react';
import { 
  CreditCardIcon, 
  BanknotesIcon,
  GlobeAltIcon,
  CheckCircleIcon,
  ShieldCheckIcon,
  LockClosedIcon,
  ArrowPathIcon,
  BuildingLibraryIcon 
} from '@heroicons/react/24/outline';
import { motion } from 'framer-motion';

const PaymentIntegration: React.FC = () => {
  const [paymentMethod, setPaymentMethod] = useState('card');
  const [currency, setCurrency] = useState('USD');
  const [isProcessing, setIsProcessing] = useState(false);
  const [paymentSuccess, setPaymentSuccess] = useState(false);

  const currencies = [
    { code: 'USD', symbol: '$', name: 'US Dollar' },
    { code: 'EUR', symbol: '€', name: 'Euro' },
    { code: 'GBP', symbol: '£', name: 'British Pound' },
    { code: 'CAD', symbol: 'C$', name: 'Canadian Dollar' },
    { code: 'AUD', symbol: 'A$', name: 'Australian Dollar' },
    { code: 'JPY', symbol: '¥', name: 'Japanese Yen' },
  ];

  const paymentMethods = [
    {
      id: 'card',
      name: 'Credit/Debit Card',
      icon: <CreditCardIcon className="h-6 w-6" />,
      processors: ['Visa', 'Mastercard', 'American Express'],
    },
    {
      id: 'paypal',
      name: 'PayPal',
      icon: <BuildingLibraryIcon className="h-6 w-6" />,
      processors: ['PayPal'],
    },
    {
      id: 'crypto',
      name: 'Cryptocurrency',
      icon: <BanknotesIcon className="h-6 w-6" />,
      processors: ['Bitcoin', 'Ethereum', 'USDC'],
    },
    {
      id: 'bank',
      name: 'Bank Transfer',
      icon: <BanknotesIcon className="h-6 w-6" />,
      processors: ['SWIFT', 'SEPA', 'ACH'],
    },
  ];

  const subscriptionPlans = [
    {
      name: 'Basic',
      price: 19.99,
      period: 'month',
      features: ['Access to premium articles', 'Community forum', 'Basic support'],
    },
    {
      name: 'Professional',
      price: 49.99,
      period: 'month',
      popular: true,
      features: ['All Basic features', 'Full course access', 'Priority support', 'Certificates'],
    },
    {
      name: 'Enterprise',
      price: 199.99,
      period: 'month',
      features: ['All Pro features', 'Team management', 'API access', 'Dedicated support'],
    },
  ];

  const handlePayment = () => {
    setIsProcessing(true);
    // Simulate payment processing
    setTimeout(() => {
      setIsProcessing(false);
      setPaymentSuccess(true);
    }, 2000);
  };

  if (paymentSuccess) {
    return (
      <div className="bg-white rounded-2xl shadow-lg p-8 text-center">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', stiffness: 200 }}
        >
          <CheckCircleIcon className="h-20 w-20 text-green-500 mx-auto mb-6" />
          <h3 className="text-2xl font-bold text-gray-900 mb-4">Payment Successful!</h3>
          <p className="text-gray-600 mb-6">
            Thank you for your payment. Your subscription is now active.
          </p>
          <div className="space-y-3 mb-8">
            <div className="flex justify-between">
              <span className="text-gray-600">Subscription:</span>
              <span className="font-semibold">Professional Plan</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Amount:</span>
              <span className="font-semibold">$49.99 USD</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Next Billing:</span>
              <span className="font-semibold">April 12, 2026</span>
            </div>
          </div>
          <button
            onClick={() => setPaymentSuccess(false)}
            className="btn-primary"
          >
            Go to Dashboard
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl shadow-lg p-8">
      <div className="flex items-center space-x-3 mb-8">
        <ShieldCheckIcon className="h-8 w-8 text-primary-600" />
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Secure Payment</h2>
          <p className="text-gray-600">Choose your preferred payment method</p>
        </div>
      </div>

      {/* Currency Selector */}
      <div className="mb-8">
        <label className="block text-sm font-medium text-gray-700 mb-3">
          Select Currency
        </label>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-2">
          {currencies.map((curr) => (
            <button
              key={curr.code}
              onClick={() => setCurrency(curr.code)}
              className={`p-3 rounded-lg border flex flex-col items-center transition-all ${
                currency === curr.code
                  ? 'border-primary-500 bg-primary-50 text-primary-700'
                  : 'border-gray-300 text-gray-700 hover:border-primary-300'
              }`}
            >
              <span className="text-lg font-semibold">{curr.symbol}</span>
              <span className="text-sm mt-1">{curr.code}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Subscription Plans */}
      <div className="mb-8">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Select Plan</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {subscriptionPlans.map((plan) => (
            <div
              key={plan.name}
              className={`p-6 rounded-xl border-2 transition-all cursor-pointer ${
                plan.popular
                  ? 'border-primary-500 bg-primary-50 shadow-lg'
                  : 'border-gray-200 hover:border-primary-300'
              }`}
            >
              {plan.popular && (
                <div className="inline-block px-3 py-1 bg-primary-500 text-white rounded-full text-sm font-medium mb-4">
                  Most Popular
                </div>
              )}
              <h4 className="text-xl font-bold text-gray-900 mb-2">{plan.name}</h4>
              <div className="mb-4">
                <span className="text-3xl font-bold">${plan.price}</span>
                <span className="text-gray-500">/{plan.period}</span>
              </div>
              <ul className="space-y-2 mb-6">
                {plan.features.map((feature, index) => (
                  <li key={index} className="flex items-center space-x-2">
                    <CheckCircleIcon className="h-5 w-5 text-green-500" />
                    <span className="text-gray-600">{feature}</span>
                  </li>
                ))}
              </ul>
              <button className={`w-full py-2 rounded-lg font-semibold ${
                plan.popular
                  ? 'btn-primary'
                  : 'border border-gray-300 text-gray-700 hover:border-primary-500 hover:text-primary-600'
              }`}>
                {plan.popular ? 'Subscribe Now' : 'Select Plan'}
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Payment Methods */}
      <div className="mb-8">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Payment Method</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {paymentMethods.map((method) => (
            <button
              key={method.id}
              onClick={() => setPaymentMethod(method.id)}
              className={`p-4 rounded-xl border-2 flex items-center justify-between transition-all ${
                paymentMethod === method.id
                  ? 'border-primary-500 bg-primary-50'
                  : 'border-gray-200 hover:border-primary-300'
              }`}
            >
              <div className="flex items-center space-x-3">
                <div className={`p-2 rounded-lg ${
                  paymentMethod === method.id
                    ? 'bg-primary-100 text-primary-600'
                    : 'bg-gray-100 text-gray-600'
                }`}>
                  {method.icon}
                </div>
                <div>
                  <div className="font-medium text-gray-900">{method.name}</div>
                  <div className="text-sm text-gray-500">
                    {method.processors.join(', ')}
                  </div>
                </div>
              </div>
              {paymentMethod === method.id && (
                <CheckCircleIcon className="h-6 w-6 text-primary-600" />
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Payment Form */}
      {paymentMethod === 'card' && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h4 className="text-lg font-semibold text-gray-900 mb-4">Card Details</h4>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Card Number
              </label>
              <input
                type="text"
                placeholder="1234 5678 9012 3456"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Expiry Date
                </label>
                <input
                  type="text"
                  placeholder="MM/YY"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  CVC
                </label>
                <input
                  type="text"
                  placeholder="123"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Cardholder Name
              </label>
              <input
                type="text"
                placeholder="John Doe"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
              />
            </div>
          </div>
        </motion.div>
      )}

      {/* Security Features */}
      <div className="mb-8 p-6 bg-gray-50 rounded-xl">
        <div className="flex items-center space-x-3 mb-4">
          <LockClosedIcon className="h-6 w-6 text-green-600" />
          <h4 className="font-semibold text-gray-900">Secure & Encrypted</h4>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="text-center">
            <div className="text-2xl font-bold text-gray-900">256-bit</div>
            <div className="text-sm text-gray-600">SSL Encryption</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-gray-900">PCI DSS</div>
            <div className="text-sm text-gray-600">Level 1 Certified</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-gray-900">2FA</div>
            <div className="text-sm text-gray-600">Verification</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-gray-900">24/7</div>
            <div className="text-sm text-gray-600">Fraud Monitoring</div>
          </div>
        </div>
      </div>

      {/* Payment Summary */}
      <div className="mb-8 p-6 border border-gray-200 rounded-xl">
        <h4 className="font-semibold text-gray-900 mb-4">Order Summary</h4>
        <div className="space-y-3">
          <div className="flex justify-between">
            <span className="text-gray-600">Professional Plan</span>
            <span className="font-semibold">$49.99</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600">Tax</span>
            <span className="font-semibold">$4.50</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600">Payment Processing</span>
            <span className="font-semibold">$1.00</span>
          </div>
          <div className="border-t pt-3">
            <div className="flex justify-between text-lg font-bold">
              <span>Total</span>
              <span className="text-primary-600">$55.49 {currency}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Terms & Submit */}
      <div className="space-y-4">
        <div className="flex items-start space-x-3">
          <input
            type="checkbox"
            id="terms"
            className="mt-1 h-4 w-4 text-primary-600"
          />
          <label htmlFor="terms" className="text-sm text-gray-600">
            I agree to the Terms of Service and Privacy Policy. I understand that 
            this is a recurring subscription that will auto-renew.
          </label>
        </div>
        <button
          onClick={handlePayment}
          disabled={isProcessing}
          className={`w-full py-4 rounded-lg font-semibold text-white transition-all ${
            isProcessing
              ? 'bg-gray-400 cursor-not-allowed'
              : 'bg-gradient-to-r from-primary-600 to-blue-600 hover:from-primary-700 hover:to-blue-700'
          }`}
        >
          {isProcessing ? (
            <div className="flex items-center justify-center space-x-2">
              <ArrowPathIcon className="h-5 w-5 animate-spin" />
              <span>Processing Payment...</span>
            </div>
          ) : (
            <div className="flex items-center justify-center space-x-2">
              <LockClosedIcon className="h-5 w-5" />
              <span>Pay $55.49 {currency}</span>
            </div>
          )}
        </button>
      </div>

      {/* Payment Processor Logos */}
      <div className="mt-8 pt-8 border-t">
        <p className="text-sm text-gray-600 mb-4 text-center">Trusted by</p>
        <div className="flex justify-center space-x-8 opacity-60">
          <div className="text-2xl font-bold text-blue-600">VISA</div>
          <div className="text-2xl font-bold text-red-600">Mastercard</div>
          <div className="text-2xl font-bold text-blue-500">PayPal</div>
          <div className="text-2xl font-bold text-yellow-500">Stripe</div>
        </div>
      </div>
    </div>
  );
};

export default PaymentIntegration;