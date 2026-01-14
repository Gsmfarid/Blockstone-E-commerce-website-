
import React from 'react';
import { Instagram, Facebook, Twitter, Mail, Phone, MapPin } from 'lucide-react';

interface FooterProps {
  onNavigate: (section: string) => void;
}

const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="bg-zinc-950 text-zinc-400 py-20 px-4 sm:px-6 lg:px-8 border-t border-zinc-800">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
        <div>
          <h3 className="text-white text-2xl font-bold tracking-tighter uppercase mb-6">
            Black Stone <span className="font-light">Fashion</span>
          </h3>
          <p className="text-sm leading-relaxed mb-6">
            Redefining luxury since 2024. Our mission is to provide high-quality, sustainable, and ethically sourced fashion for the modern era.
          </p>
          <div className="flex gap-4">
            <Instagram size={20} className="hover:text-white cursor-pointer transition-colors" />
            <Facebook size={20} className="hover:text-white cursor-pointer transition-colors" />
            <Twitter size={20} className="hover:text-white cursor-pointer transition-colors" />
          </div>
        </div>

        <div>
          <h4 className="text-white text-sm font-bold uppercase tracking-widest mb-6">Collections</h4>
          <ul className="space-y-4 text-sm">
            <li onClick={() => onNavigate('All')} className="hover:text-white cursor-pointer transition-colors">Men's Apparel</li>
            <li onClick={() => onNavigate('All')} className="hover:text-white cursor-pointer transition-colors">Women's Apparel</li>
            <li onClick={() => onNavigate('All')} className="hover:text-white cursor-pointer transition-colors">Accessories</li>
            <li onClick={() => onNavigate('All')} className="hover:text-white cursor-pointer transition-colors">New Arrivals</li>
          </ul>
        </div>

        <div>
          <h4 className="text-white text-sm font-bold uppercase tracking-widest mb-6">Customer Care</h4>
          <ul className="space-y-4 text-sm">
            <li className="hover:text-white cursor-pointer transition-colors">Shipping & Returns</li>
            <li className="hover:text-white cursor-pointer transition-colors">Size Guide</li>
            <li className="hover:text-white cursor-pointer transition-colors">Contact Us</li>
            <li className="hover:text-white cursor-pointer transition-colors">Privacy Policy</li>
          </ul>
        </div>

        <div>
          <h4 className="text-white text-sm font-bold uppercase tracking-widest mb-6">Visit Our Atelier</h4>
          <ul className="space-y-4 text-sm">
            <li className="flex items-center gap-3">
              <MapPin size={16} /> 123 Fashion Street, Dhaka, BD
            </li>
            <li className="flex items-center gap-3">
              <Phone size={16} /> +880 1234 567890
            </li>
            <li className="flex items-center gap-3">
              <Mail size={16} /> concierge@blackstone.com
            </li>
          </ul>
        </div>
      </div>
      <div className="max-w-7xl mx-auto mt-20 pt-8 border-t border-zinc-900 text-[10px] text-center uppercase tracking-[0.3em]">
        © 2024 Black Stone Fashion. Handcrafted in Bangladesh.
      </div>
    </footer>
  );
};

export default Footer;
