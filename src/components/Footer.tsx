import React from 'react';
import { Link } from 'react-router-dom';
import { 
  CurrencyDollarIcon, 
  GlobeAltIcon, 
  EnvelopeIcon, 
  PhoneIcon,
  MapPinIcon 
} from '@heroicons/react/24/outline';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    Product: [
      { name: 'Articles', path: '/articles' },
      { name: 'Courses', path: '/courses' },
      { name: 'Pricing', path: '/pricing' },
      { name: 'API Access', path: '/api' },
      { name: 'Status', path: '/status' },
    ],
    Company: [
      { name: 'About', path: '/about' },
      { name: 'Careers', path: '/careers' },
      { name: 'Press', path: '/press' },
      { name: 'Partners', path: '/partners' },
      { name: 'Contact', path: '/contact' },
    ],
    Resources: [
      { name: 'Documentation', path: '/docs' },
      { name: 'Blog', path: '/blog' },
      { name: 'Tutorials', path: '/tutorials' },
      { name: 'Community', path: '/community' },
      { name: 'Support', path: '/support' },
    ],
    Legal: [
      { name: 'Privacy Policy', path: '/privacy' },
      { name: 'Terms of Service', path: '/terms' },
      { name: 'Cookie Policy', path: '/cookies' },
      { name: 'GDPR', path: '/gdpr' },
      { name: 'CCPA', path: '/ccpa' },
    ],
  };

  const socialLinks = [
    { name: 'Twitter', icon: '🐦', url: 'https://twitter.com/techprofithub' },
    { name: 'GitHub', icon: '💻', url: 'https://github.com/techprofithub' },
    { name: 'LinkedIn', icon: '💼', url: 'https://linkedin.com/company/techprofithub' },
    { name: 'YouTube', icon: '🎥', url: 'https://youtube.com/techprofithub' },
    { name: 'Discord', icon: '🎮', url: 'https://discord.gg/techprofithub' },
  ];

  return (
    <footer className="bg-gray-900 text-white">
      <div className="container-custom py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <CurrencyDollarIcon className="h-8 w-8 text-primary-400" />
              <span className="text-2xl font-bold">
                TechProfit<span className="text-primary-400">Hub</span>
              </span>
            </div>
            <p className="text-gray-400 mb-6 max-w-md">
              Empowering developers worldwide to monetize their skills and knowledge.
              Join our community of 50,000+ tech professionals.
            </p>
            
            {/* Newsletter */}
            <div className="mb-8">
              <h4 className="font-semibold mb-3">Stay Updated</h4>
              <div className="flex">
                <input
                  type="email"
                  placeholder="Your email address"
                  className="flex-1 px-4 py-2 rounded-l-lg bg-gray-800 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary-500"
                />
                <button className="btn-primary px-6 rounded-l-none">
                  Subscribe
                </button>
              </div>
              <p className="text-sm text-gray-500 mt-2">
                Weekly insights on tech monetization
              </p>
            </div>

            {/* Social Links */}
            <div>
              <h4 className="font-semibold mb-3">Follow Us</h4>
              <div className="flex space-x-4">
                {socialLinks.map((social) => (
                  <a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="h-10 w-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-primary-600 transition-colors"
                    title={social.name}
                  >
                    <span className="text-lg">{social.icon}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Link Columns */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h3 className="font-semibold text-lg mb-4">{category}</h3>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link.name}>
                    <Link
                      to={link.path}
                      className="text-gray-400 hover:text-primary-400 transition-colors"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-gray-800 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="mb-4 md:mb-0">
              <p className="text-gray-400">
                &copy; {currentYear} TechProfitHub. All rights reserved.
              </p>
            </div>

            <div className="flex items-center space-x-6 text-gray-400">
              <div className="flex items-center space-x-2">
                <GlobeAltIcon className="h-5 w-5" />
                <span>Global Coverage</span>
              </div>
              
              <div className="flex items-center space-x-2">
                <EnvelopeIcon className="h-5 w-5" />
                <a href="mailto:support@techprofithub.com" className="hover:text-primary-400">
                  support@techprofithub.com
                </a>
              </div>
              
              <div className="flex items-center space-x-2">
                <PhoneIcon className="h-5 w-5" />
                <span>+1 (555) 123-4567</span>
              </div>
            </div>
          </div>

          {/* Trust Badges */}
          <div className="mt-8 flex flex-wrap justify-center gap-6">
            <div className="flex items-center space-x-2 bg-gray-800 px-4 py-2 rounded-lg">
              <span>🔒</span>
              <span>SSL Secure</span>
            </div>
            <div className="flex items-center space-x-2 bg-gray-800 px-4 py-2 rounded-lg">
              <span>💳</span>
              <span>Stripe Verified</span>
            </div>
            <div className="flex items-center space-x-2 bg-gray-800 px-4 py-2 rounded-lg">
              <span>🏆</span>
              <span>Google Partner</span>
            </div>
            <div className="flex items-center space-x-2 bg-gray-800 px-4 py-2 rounded-lg">
              <span>⭐</span>
              <span>4.9/5 Rating</span>
            </div>
          </div>

          {/* Location Info */}
          <div className="mt-8 text-center text-gray-500 text-sm">
            <div className="flex items-center justify-center space-x-2">
              <MapPinIcon className="h-4 w-4" />
              <span>123 Tech Street, San Francisco, CA 94107, USA</span>
            </div>
            <p className="mt-2">
              Serving developers in 150+ countries with localized content and support
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;