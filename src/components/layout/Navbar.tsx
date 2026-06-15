import { Link } from 'react-router-dom';
import { Menu, X, ChevronRight } from 'lucide-react';
import { useState } from 'react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Programs', path: '/programs' },
    { name: 'Teams', path: '/teams' },
    { name: 'Fixtures', path: '/fixtures' },
    { name: 'Players', path: '/players' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <nav className="bg-gqs-blue text-white sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex-shrink-0 flex items-center">
            <Link to="/" className="font-heading font-bold text-2xl tracking-tight">
              GQS<span className="text-gqs-gold">.</span>
            </Link>
          </div>
          
          <div className="hidden md:flex space-x-8 items-center">
            {navLinks.map((link) => (
              <Link 
                key={link.name} 
                to={link.path}
                className="text-gray-200 hover:text-white hover:text-gqs-gold transition-colors text-sm font-medium"
              >
                {link.name}
              </Link>
            ))}
            <Link 
              to="/registration" 
              className="bg-gqs-gold text-gqs-black px-5 py-2.5 rounded-sm font-medium text-sm hover:opacity-90 transition-opacity flex items-center gap-1"
            >
              Join Academy <ChevronRight size={16} />
            </Link>
          </div>

          <div className="md:hidden flex items-center">
            <button 
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-200 hover:text-white"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <div className="md:hidden bg-[#0a1730]">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className="block px-3 py-3 text-base font-medium text-white hover:bg-gqs-blue hover:text-gqs-gold transition-colors"
                onClick={() => setIsOpen(false)}
              >
                {link.name}
              </Link>
            ))}
            <Link 
              to="/registration" 
              className="block px-3 py-3 mt-4 text-center text-base font-medium text-gqs-black bg-gqs-gold rounded-sm"
              onClick={() => setIsOpen(false)}
            >
              Join Our Academy
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
