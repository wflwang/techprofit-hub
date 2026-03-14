import React from 'react';
import { Helmet } from 'react-helmet';
import EnhancedNavbar from '../components/EnhancedNavbar';
import HeroSection from '../components/HeroSection';
import ContentShowcase from '../components/ContentShowcase';
import RevenueDashboard from '../components/RevenueDashboard';
import PaymentIntegration from '../components/PaymentIntegration';
import AdMonetization from '../components/AdMonetization';
import AffiliateMarketing from '../components/AffiliateMarketing';
import Footer from '../components/Footer';
import { 
  CurrencyDollarIcon, 
  ChartBarIcon, 
  GlobeAltIcon,
  ShieldCheckIcon,
  RocketLaunchIcon,
  UserGroupIcon 
} from '@heroicons/react/24/outline';

const Home: React.FC = () => {
  const features = [
    {
      icon: <CurrencyDollarIcon className="h-8 w-8" />,
      title: 'Multiple Revenue Streams',
      description: 'Combine subscriptions, ads, courses, and affiliate marketing for maximum earnings',
    },
    {
      icon: <ChartBarIcon className="h-8 w-8" />,
      title: 'Real-time Analytics',
      description: 'Track performance, optimize strategies, and maximize your revenue potential',
    },
    {
      icon: <GlobeAltIcon className="h-8 w-8" />,
      title: 'Global Audience',
      description: 'Reach developers worldwide with multi-language support and localized content',
    },
    {
      icon: <ShieldCheckIcon className="h-8 w-8" />,
      title: 'Secure Payments',
      description: 'Enterprise-grade security with PCI compliance and fraud protection',
    },
    {
      icon: <RocketLaunchIcon className="h-8 w-8" />,
      title: 'Automated Scaling',
      description: 'Grow your revenue without increasing workload through smart automation',
    },
    {
      icon: <UserGroupIcon className="h-8 w-8" />,
      title: 'Community Network',
      description: 'Connect with other creators, share insights, and collaborate on projects',
    },
  ];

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

      <div className="min-h-screen bg-gray-50">
        <EnhancedNavbar />
        
        <main>
          <HeroSection />
          
          {/* Features Section */}
          <section className="py-16 bg-white">
            <div className="container-custom">
              <div className="text-center mb-12">
                <h2 className="text-3xl font-bold text-gray-900 mb-4">
                  Everything You Need to <span className="gradient-text">Earn More</span>
                </h2>
                <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                  A complete platform designed specifically for tech professionals
                  to monetize their skills effectively.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {features.map((feature, index) => (
                  <div
                    key={index}
                    className="bg-gray-50 p-6 rounded-2xl border border-gray-200 hover:border-primary-300 transition-colors card-hover"
                  >
                    <div className="p-3 rounded-xl bg-primary-100 text-primary-600 w-fit mb-4">
                      {feature.icon}
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-3">
                      {feature.title}
                    </h3>
                    <p className="text-gray-600">
                      {feature.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <ContentShowcase />

          {/* Monetization Dashboard Preview */}
          <section className="py-16 bg-gradient-to-b from-white to-gray-50">
            <div className="container-custom">
              <div className="text-center mb-12">
                <h2 className="text-3xl font-bold text-gray-900 mb-4">
                  <span className="gradient-text">Complete Monetization</span> Dashboard
                </h2>
                <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                  Manage all your revenue streams from one centralized dashboard with
                  real-time analytics and optimization tools.
                </p>
              </div>

              <div className="space-y-8">
                <RevenueDashboard />
                
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  <PaymentIntegration />
                  <AdMonetization />
                </div>

                <AffiliateMarketing />
              </div>
            </div>
          </section>

          {/* CTA Section */}
          <section className="py-20 bg-gradient-to-r from-primary-600 to-blue-700">
            <div className="container-custom text-center">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
                Start Earning from Your Technical Skills Today
              </h2>
              <p className="text-xl text-primary-100 mb-10 max-w-3xl mx-auto">
                Join 50,000+ developers who are already monetizing their expertise
                through our platform. No technical setup required.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button className="bg-white text-primary-600 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-gray-100 transition-colors shadow-lg">
                  Get Started Free
                </button>
                <button className="bg-transparent border-2 border-white text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-white hover:text-primary-600 transition-colors">
                  Schedule a Demo
                </button>
              </div>

              {/* Trust Indicators */}
              <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8">
                <div className="text-center">
                  <div className="text-3xl font-bold text-white mb-2">95%</div>
                  <div className="text-primary-200">Satisfaction Rate</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-white mb-2">$2.8M+</div>
                  <div className="text-primary-200">Platform Revenue</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-white mb-2">150+</div>
                  <div className="text-primary-200">Countries</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-white mb-2">24/7</div>
                  <div className="text-primary-200">Support</div>
                </div>
              </div>
            </div>
          </section>

          {/* FAQ Section */}
          <section className="py-16 bg-white">
            <div className="container-custom">
              <div className="text-center mb-12">
                <h2 className="text-3xl font-bold text-gray-900 mb-4">
                  Frequently Asked Questions
                </h2>
                <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                  Get answers to common questions about monetizing your technical skills
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                {[
                  {
                    question: 'How much can I earn on TechProfitHub?',
                    answer: 'Earnings vary based on content quality and engagement. Our top creators earn $5,000-$15,000 monthly through multiple revenue streams.',
                  },
                  {
                    question: 'What types of content perform best?',
                    answer: 'In-depth tutorials, coding courses, framework comparisons, and real-world project guides generate the highest revenue.',
                  },
                  {
                    question: 'Is there a minimum payout threshold?',
                    answer: 'Yes, the minimum payout is $50. Payments are processed monthly via PayPal, bank transfer, or cryptocurrency.',
                  },
                  {
                    question: 'How do I get started as a creator?',
                    answer: 'Sign up for free, complete your profile, and start publishing content. Our team will help you optimize for maximum earnings.',
                  },
                  {
                    question: 'What support do you provide?',
                    answer: 'We offer 24/7 support, content strategy guidance, technical assistance, and regular performance reviews.',
                  },
                  {
                    question: 'Is my content protected?',
                    answer: 'Yes, we use industry-standard DRM protection, content licensing, and strict copyright enforcement.',
                  },
                ].map((faq, index) => (
                  <div key={index} className="p-6 bg-gray-50 rounded-xl">
                    <h3 className="text-lg font-semibold text-gray-900 mb-3">
                      {faq.question}
                    </h3>
                    <p className="text-gray-600">
                      {faq.answer}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </main>

        <Footer />
      </div>
    </>
  );
};

export default Home;