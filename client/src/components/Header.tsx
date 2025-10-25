import { Link, useLocation } from 'react-router-dom';
import { Search, Menu, X } from 'lucide-react';
import { useState, useEffect } from 'react';

const Header = () => {
  const location = useLocation();
  const [drawerOpen, setDrawerOpen] = useState(false);

  const isActive = (path: string) => location.pathname === path;

  const navLinks = [
    { name: 'CRYPTO', path: '/category/crypto' },
    { name: 'FINANCE', path: '/category/finance' },
    { name: 'GAMEFI', path: '/category/gamefi' },
    { name: 'TECH', path: '/category/tech' },
    { name: 'ABOUT', path: '/about' },
  ];

  // Close drawer when route changes
  useEffect(() => {
    setDrawerOpen(false);
  }, [location.pathname]);

  // Prevent body scroll when drawer is open
  useEffect(() => {
    if (drawerOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [drawerOpen]);

  return (
    <>
      <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-12">
          <div className="flex items-center justify-between h-16">
            {/* Mobile: Hamburger Menu */}
            <button
              onClick={() => setDrawerOpen(true)}
              className="md:hidden p-2 text-gray-600 hover:text-purple-600 transition-colors"
              aria-label="Open menu"
            >
              <Menu className="w-6 h-6" />
            </button>

            {/* Logo - Centered on mobile, left on desktop */}
            <Link to="/" className="flex items-center space-x-2 md:flex-grow-0 absolute left-1/2 transform -translate-x-1/2 md:static md:transform-none">
              <img src="/logo.png" alt="Coinity" className="h-8 w-auto" />
              <span className="text-xl md:text-2xl font-bold text-gray-900">Coinity</span>
            </Link>

            {/* Desktop Navigation */}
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

            {/* Search Button */}
            <Link
              to="/search"
              className="p-2 text-gray-600 hover:text-purple-600 transition-colors"
            >
              <Search className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Overlay */}
      {drawerOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-50 md:hidden"
          onClick={() => setDrawerOpen(false)}
        />
      )}

      {/* Mobile Drawer */}
      <div
        className={`fixed top-0 left-0 h-full w-80 bg-white shadow-2xl z-50 transform transition-transform duration-300 ease-in-out md:hidden ${
          drawerOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Drawer Header */}
        <div className="flex items-center justify-between p-4 border-b border-gray-200">
          <Link to="/" className="flex items-center space-x-2">
            <img src="/logo.png" alt="Coinity" className="h-8 w-auto" />
            <span className="text-xl font-bold text-gray-900">Coinity</span>
          </Link>
          <button
            onClick={() => setDrawerOpen(false)}
            className="p-2 text-gray-600 hover:text-purple-600 transition-colors"
            aria-label="Close menu"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Drawer Navigation Links */}
        <nav className="flex flex-col p-4 space-y-2">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`px-4 py-3 text-base font-medium tracking-wide rounded-lg transition-colors ${
                isActive(link.path)
                  ? 'bg-purple-50 text-purple-600'
                  : 'text-gray-700 hover:bg-gray-50 hover:text-purple-600'
              }`}
            >
              {link.name}
            </Link>
          ))}
        </nav>
      </div>
    </>
  );
};

export default Header;
