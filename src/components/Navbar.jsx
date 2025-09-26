import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ShoppingBag, Menu, X, Search, User, Heart } from 'lucide-react';
import ShoesIcon from '../assets/icon.png'; // Assuming you have an icon for shoes

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 10) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMenuOpen(false);
  }, [location]);

  const navLinks = [
    { name: 'Beranda', path: '/' },
    { name: 'Produk', path: '/products' },
    { name: 'Pria', path: '/men' },
    { name: 'Wanita', path: '/women' },
    { name: 'Anak', path: '/kids' },
    { name: 'Koleksi', path: '/collections' },
    { name: 'Tentang', path: '/about' },
  ];

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white/95 backdrop-blur-sm shadow-sm' : 'bg-white'}`}>
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center">
            <Link to="/" className="flex items-center text-2xl font-bold tracking-tighter text-gray-800">
                {/* Tambahkan ikon sebelum teks */}
                <img 
                src={ShoesIcon} 
                alt="Shoe Icon" 
                className="h-8 w-8 mr-1" // Sesuaikan ukuran dan margin
                />
                <span className="text-slate-700">SNEAKERS.</span>
                <span className="text-emerald-600">ID</span>
            </Link>
            </div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-8">
            <div className="flex space-x-6">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  className={`relative px-1 py-2 text-sm font-medium transition-colors duration-200 ${
                    location.pathname === link.path 
                      ? 'text-emerald-600' 
                      : 'text-slate-700 hover:text-emerald-500'
                  }`}
                >
                  {link.name}
                  {location.pathname === link.path && (
                    <span className="absolute bottom-0 left-0 h-0.5 w-full bg-emerald-500 rounded-full"></span>
                  )}
                </Link>
              ))}
            </div>
          </div>

          {/* Desktop Right Side */}
          <div className="hidden lg:flex items-center space-x-5">
            {/* Search Bar */}
            <div className="relative w-64">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search className="h-4 w-4 text-slate-400" />
              </div>
              <input
                type="text"
                placeholder="Cari sepatu, merek, atau kategori..."
                className="block w-full pl-10 pr-4 py-2 border border-slate-200 rounded-full text-sm placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-emerald-400 focus:border-emerald-400 bg-slate-50 transition-all"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>

            {/* Icons */}
            <div className="flex items-center space-x-4">
              <Link
                to="/wishlist"
                className="p-2 text-slate-600 hover:text-emerald-500 rounded-full hover:bg-slate-100 transition-colors"
              >
                <Heart className="h-5 w-5" />
              </Link>
              <Link
                to="/account"
                className="p-2 text-slate-600 hover:text-emerald-500 rounded-full hover:bg-slate-100 transition-colors"
              >
                <User className="h-5 w-5" />
              </Link>
              <Link
                to="/cart"
                className="p-2 text-slate-600 hover:text-emerald-500 rounded-full hover:bg-slate-100 transition-colors relative"
              >
                <ShoppingBag className="h-5 w-5" />
                <span className="absolute -top-1 -right-1 bg-emerald-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                  3
                </span>
              </Link>
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="lg:hidden flex items-center space-x-4">
            <Link
              to="/search"
              className="p-2 text-slate-600 hover:text-emerald-500 rounded-full hover:bg-slate-100 transition-colors"
            >
              <Search className="h-5 w-5" />
            </Link>
            <Link
              to="/cart"
              className="p-2 text-slate-600 hover:text-emerald-500 rounded-full hover:bg-slate-100 transition-colors relative"
            >
              <ShoppingBag className="h-5 w-5" />
              <span className="absolute -top-1 -right-1 bg-emerald-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                3
              </span>
            </Link>
            <button
              onClick={toggleMenu}
              className="p-2 text-slate-600 hover:text-emerald-500 rounded-full hover:bg-slate-100 focus:outline-none transition-colors"
            >
              {isMenuOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <div className="lg:hidden bg-white shadow-lg">
          <div className="px-5 py-3 border-b border-slate-100">
            <div className="relative">
              <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
                <Search className="h-4 w-4 text-slate-400" />
              </div>
              <input
                type="text"
                placeholder="Cari produk..."
                className="block w-full pl-10 pr-4 py-2 border border-slate-200 rounded-full text-sm placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-emerald-400 focus:border-emerald-400 bg-slate-50"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>
          
          <div className="px-5 py-3">
            <div className="flex flex-col space-y-2">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  className={`px-3 py-3 rounded-lg text-base font-medium transition-colors ${
                    location.pathname === link.path
                      ? 'bg-emerald-50 text-emerald-600'
                      : 'text-slate-700 hover:bg-slate-50'
                  }`}
                  onClick={() => setIsMenuOpen(false)}
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </div>

          <div className="px-5 py-4 border-t border-slate-100">
            <div className="flex flex-col space-y-3">
              <Link
                to="/account"
                className="flex items-center px-3 py-2 rounded-lg text-slate-700 hover:bg-slate-50 transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                <User className="h-5 w-5 mr-3" />
                <span>Akun Saya</span>
              </Link>
              <Link
                to="/wishlist"
                className="flex items-center px-3 py-2 rounded-lg text-slate-700 hover:bg-slate-50 transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                <Heart className="h-5 w-5 mr-3" />
                <span>Wishlist</span>
              </Link>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;