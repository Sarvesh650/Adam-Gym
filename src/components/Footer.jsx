import { Dumbbell, Globe, Link, Mail, Send, MapPin, Phone } from 'lucide-react';
import { motion } from 'framer-motion';

const Footer = () => {
  return (
    <footer className="bg-secondary-dark pt-24 pb-12 border-t border-white/5 relative overflow-hidden">
      {/* Visual background details */}
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-primary/50 to-transparent"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 mb-20 items-start">
          <div className="lg:col-span-1">
            <div className="flex items-center space-x-2 mb-8">
              <Dumbbell className="w-8 h-8 text-primary" />
              <span className="text-2xl font-black font-outfit uppercase tracking-tighter">
                ADAM <span className="text-primary italic">FITNESS</span>
              </span>
            </div>
            <p className="text-gray-500 font-medium mb-10 leading-relaxed text-sm">
              The leading unisex fitness center in Madurai. Dedicated to transforming lives through professional coaching and a high-energy environment.
            </p>
            <div className="flex space-x-4">
              {[Globe, Link, Mail].map((Icon, i) => (
                <motion.a 
                   key={i} 
                   href="#" 
                   whileHover={{ scale: 1.1 }}
                   className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-white hover:text-primary hover:border-primary transition-all duration-300"
                >
                  <Icon className="w-5 h-5" />
                </motion.a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-black uppercase tracking-widest text-xs mb-8 text-white">Quick Links</h4>
            <ul className="space-y-6">
              {['Home', 'Features', 'Pricing', 'About', 'Gallery', 'BMI', 'Contact'].map((link) => (
                <li key={link}>
                  <a href={`#${link.toLowerCase()}`} className="text-gray-500 hover:text-primary transition-colors text-sm font-bold uppercase tracking-widest">{link}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-black uppercase tracking-widest text-xs mb-8 text-white">Connect</h4>
            <ul className="space-y-8">
               <li className="flex items-start gap-4">
                <div className="p-3 bg-white/5 rounded-2xl border border-white/10">
                  <MapPin className="w-4 h-4 text-primary" />
                </div>
                <div>
                  <h5 className="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-1">Our Location</h5>
                  <p className="text-xs font-bold text-white max-w-xs transition-colors">First Floor, Annam Complex, near Guru Cinema & Aasife Biryani, Kalavasal, Madurai, Tamil Nadu, 625016</p>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <div className="p-3 bg-white/5 rounded-2xl border border-white/10">
                  <Phone className="w-4 h-4 text-primary" />
                </div>
                <div>
                  <h5 className="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-1">Phone</h5>
                  <p className="text-xs font-bold text-white">096295 28100</p>
                </div>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-black uppercase tracking-widest text-xs mb-8 text-white">Newsletter</h4>
            <div className="relative mb-6 group">
              <input 
                 type="email" 
                 placeholder="Your Email" 
                 className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white focus:outline-none focus:border-primary transition-colors text-xs font-bold"
              />
              <button className="absolute right-2 top-2 p-3 bg-primary rounded-xl text-white hover:bg-primary-dark transition-colors">
                <Send className="w-4 h-4" />
              </button>
            </div>
            <p className="text-gray-600 font-bold uppercase tracking-[0.2em] text-[10px]">Get daily fitness tips & offers</p>
          </div>
        </div>

        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-[10px] text-gray-500 font-black uppercase tracking-[0.3em]">
            © 2024 <span className="text-primary italic">ADAM Fitness Studio</span>. All rights reserved.
          </p>
          <div className="flex gap-8">
            <a href="#" className="text-[10px] text-gray-600 font-bold uppercase tracking-widest hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="text-[10px] text-gray-600 font-bold uppercase tracking-widest hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
