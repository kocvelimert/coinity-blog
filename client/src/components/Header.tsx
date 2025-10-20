import { Link, useLocation } from 'react-router-dom';
import { Search } from 'lucide-react';
import { useState } from 'react';

const Header = () => {
  const location = useLocation();
  const [searchOpen, setSearchOpen] = useState(false);

  const isActive = (path: string) => location.pathname === path;

  const navLinks = [
    { name: 'NEWS', path: '/' },
    { name: 'CRYPTO', path: '/category/crypto' },
    { name: 'FINANCE', path: '/category/finance' },
    { name: 'GAMEFI', path: '/category/gamefi' },
    { name: 'TECH', path: '/category/tech' },
    { name: 'ABOUT', path: '/about' },
  ];

  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-[1400px] mx-auto px-6 sm:px-8 lg:px-12">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center space-x-2">
            <img src="/logo.png" alt="Coinity" className="h-8 w-auto" />
            <span className="text-2xl font-bold text-gray-900">Coinity</span>
          </Link>

          <nav className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`text-sm font-medium tracking-wide transition-colors hover:text-purple-600 ${
                  isActive(link.path) ? 'text-purple-600' : 'text-gray-700'
                }`}
              >
                {link.name}
              </Link>
            ))}
          </nav>

          <div className="flex items-center space-x-4">
            <Link
              to="/search"
              className="p-2 text-gray-600 hover:text-purple-600 transition-colors"
            >
              <Search className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
