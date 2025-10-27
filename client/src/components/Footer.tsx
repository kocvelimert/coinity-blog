import { Link } from 'react-router-dom';
import { Mail, Send } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-white border-t border-gray-200 mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <img src="/logo.png" alt="Coinity" className="h-8 w-auto mb-4" />
            <p className="text-sm text-gray-600 leading-relaxed">
              A global blockchain media outlet offering in-depth coverage, expert analysis, 
              and industry perspectives for the Web3 community.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-gray-900 mb-4">Explore</h3>
            <ul className="space-y-2">
              <li><Link to="/category/crypto" className="text-sm text-gray-600 hover:text-purple-600 transition-colors">Crypto</Link></li>
              <li><Link to="/category/finance" className="text-sm text-gray-600 hover:text-purple-600 transition-colors">Finance</Link></li>
              <li><Link to="/category/gamefi" className="text-sm text-gray-600 hover:text-purple-600 transition-colors">GameFi</Link></li>
              <li><Link to="/category/tech" className="text-sm text-gray-600 hover:text-purple-600 transition-colors">Tech</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-gray-900 mb-4">Company</h3>
            <ul className="space-y-2">
              <li><Link to="/about" className="text-sm text-gray-600 hover:text-purple-600 transition-colors">About</Link></li>
              <li><Link to="/privacy-policy" className="text-sm text-gray-600 hover:text-purple-600 transition-colors">Privacy Policy</Link></li>
              <li><Link to="/terms-conditions" className="text-sm text-gray-600 hover:text-purple-600 transition-colors">Terms & Conditions</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-gray-900 mb-4">Contact & Socials</h3>
            
            {/* Email */}
            <div className="flex items-center gap-2 mb-4 p-3 bg-gray-50 rounded-lg border border-gray-200">
              <Mail className="w-4 h-4 text-purple-600 flex-shrink-0" />
              <a 
                href="mailto:contact@coinity.co" 
                className="text-sm text-gray-700 hover:text-purple-600 transition-colors break-all"
              >
                contact@coinity.co
              </a>
            </div>

            {/* Social Media */}
            <div className="flex gap-3">
              <a 
                href="https://x.com/coinitynews" 
                target="_blank" 
                rel="noopener noreferrer"
                className="p-2.5 bg-gray-100 rounded-lg text-gray-600 hover:bg-purple-600 hover:text-white transition-colors"
                aria-label="Follow us on X (Twitter)"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                </svg>
              </a>
              <a 
                href="https://t.me/CoinityNews" 
                target="_blank" 
                rel="noopener noreferrer"
                className="p-2.5 bg-gray-100 rounded-lg text-gray-600 hover:bg-purple-600 hover:text-white transition-colors"
                aria-label="Join us on Telegram"
              >
                <Send className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-200 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-sm text-gray-600">
            Copyright © {currentYear} Coinity | All Rights Reserved
          </p>
          <div className="flex space-x-4 mt-4 md:mt-0">
            <span className="text-xs text-gray-500">EN</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
