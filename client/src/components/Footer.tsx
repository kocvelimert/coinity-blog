import { Link } from 'react-router-dom';
import { Twitter, Linkedin, Facebook, Instagram } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-white border-t border-gray-200 mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <img src="/logo.png" alt="Coinity" className="h-8 w-auto mb-4" />
            <p className="text-sm text-gray-600 leading-relaxed">
              Stay informed about the latest developments in cryptocurrency, Web3,
              DeFi, and blockchain technology.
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
              <li><a href="#" className="text-sm text-gray-600 hover:text-purple-600 transition-colors">Advertise</a></li>
              <li><a href="#" className="text-sm text-gray-600 hover:text-purple-600 transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="text-sm text-gray-600 hover:text-purple-600 transition-colors">Terms Of Services</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-gray-900 mb-4">Social Media</h3>
            <div className="flex space-x-3">
              <a href="#" className="p-2 bg-gray-100 rounded-lg text-gray-600 hover:bg-purple-600 hover:text-white transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="p-2 bg-gray-100 rounded-lg text-gray-600 hover:bg-purple-600 hover:text-white transition-colors">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="#" className="p-2 bg-gray-100 rounded-lg text-gray-600 hover:bg-purple-600 hover:text-white transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="p-2 bg-gray-100 rounded-lg text-gray-600 hover:bg-purple-600 hover:text-white transition-colors">
                <Instagram className="w-5 h-5" />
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
