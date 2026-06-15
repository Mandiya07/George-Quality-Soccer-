import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Instagram, Facebook, Youtube } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gqs-blue text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          <div>
            <Link to="/" className="font-heading font-bold text-3xl tracking-tight mb-4 inline-block">
              George Quality Soccer<span className="text-gqs-gold">.</span>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              Developing young people into top class soccer players through professional coaching, character development, education, and opportunity.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-gqs-gold hover:text-gqs-black transition-colors">
                <Facebook size={20} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-gqs-gold hover:text-gqs-black transition-colors">
                <Instagram size={20} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-gqs-gold hover:text-gqs-black transition-colors">
                <Youtube size={20} />
              </a>
            </div>
          </div>
          
          <div>
            <h4 className="font-heading font-semibold text-lg mb-6">Quick Links</h4>
            <ul className="space-y-3">
              <li><Link to="/about" className="text-gray-400 hover:text-gqs-gold transition-colors text-sm">About Us</Link></li>
              <li><Link to="/coaching-staff" className="text-gray-400 hover:text-gqs-gold transition-colors text-sm">Coaching Staff</Link></li>
              <li><Link to="/programs" className="text-gray-400 hover:text-gqs-gold transition-colors text-sm">Academy Programs</Link></li>
              <li><Link to="/player-development" className="text-gray-400 hover:text-gqs-gold transition-colors text-sm">Player Development</Link></li>
              <li><Link to="/teams" className="text-gray-400 hover:text-gqs-gold transition-colors text-sm">Our Teams</Link></li>
              <li><Link to="/fixtures" className="text-gray-400 hover:text-gqs-gold transition-colors text-sm">Fixtures & Results</Link></li>
              <li><Link to="/players" className="text-gray-400 hover:text-gqs-gold transition-colors text-sm">Player Profiles</Link></li>
              <li><Link to="/shop" className="text-gray-400 hover:text-gqs-gold transition-colors text-sm">Academy Shop</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-heading font-semibold text-lg mb-6">Get Involved</h4>
            <ul className="space-y-3">
              <li><Link to="/sponsorship" className="text-gray-400 hover:text-gqs-gold transition-colors text-sm">Sponsorship</Link></li>
              <li><Link to="/community-impact" className="text-gray-400 hover:text-gqs-gold transition-colors text-sm">Community Impact</Link></li>
              <li><Link to="/tournaments" className="text-gray-400 hover:text-gqs-gold transition-colors text-sm">Tournaments</Link></li>
              <li><Link to="/success-stories" className="text-gray-400 hover:text-gqs-gold transition-colors text-sm">Success Stories</Link></li>
              <li><Link to="/gallery" className="text-gray-400 hover:text-gqs-gold transition-colors text-sm">Gallery</Link></li>
              <li><Link to="/blog" className="text-gray-400 hover:text-gqs-gold transition-colors text-sm">Academy Blog</Link></li>
              <li><Link to="/registration" className="text-gray-400 hover:text-gqs-gold transition-colors text-sm">Registration</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-heading font-semibold text-lg mb-6">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="text-gqs-gold mt-1 shrink-0" size={18} />
                <span className="text-gray-400 text-sm">Waterford Kamhlaba College UWCSA, Mbabane, Eswatini</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="text-gqs-gold shrink-0" size={18} />
                <span className="text-gray-400 text-sm">+268 7628 0491</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="text-gqs-gold shrink-0" size={18} />
                <span className="text-gray-400 text-sm">georgequalitysoccer@gmail.com</span>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-xs text-center md:text-left">
            &copy; {new Date().getFullYear()} George Quality Soccer. All rights reserved.
          </p>
          <div className="flex gap-4">
            <Link to="#" className="text-gray-500 hover:text-white transition-colors text-xs">Privacy Policy</Link>
            <Link to="#" className="text-gray-500 hover:text-white transition-colors text-xs">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
