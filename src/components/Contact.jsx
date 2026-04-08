import { motion } from 'framer-motion';
import { Phone, MapPin, Mail, Send, ExternalLink, MessageCircle } from 'lucide-react';

const Contact = () => {
  return (
    <section id="contact" className="py-24 bg-black relative">
       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-black mb-12 uppercase tracking-tighter leading-none">
              Start Your <span className="text-primary italic">Transformation</span> Today
            </h2>
            
            <div className="space-y-10">
              <div className="flex items-start gap-6 group">
                <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center border border-primary/20 group-hover:bg-primary transition-all duration-300">
                  <Phone className="w-6 h-6 text-primary group-hover:text-white transition-colors" />
                </div>
                <div>
                  <h4 className="font-bold text-gray-500 uppercase tracking-widest text-xs mb-2">Call Us Anytime</h4>
                  <a href="tel:09629528100" className="text-2xl font-black text-white hover:text-primary transition-colors">09629528100</a>
                </div>
              </div>

              <div className="flex items-start gap-6 group">
                <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center border border-primary/20 group-hover:bg-primary transition-all duration-300">
                  <MapPin className="w-6 h-6 text-primary group-hover:text-white transition-colors" />
                </div>
                <div>
                  <h4 className="font-bold text-gray-500 uppercase tracking-widest text-xs mb-2">Our Studio</h4>
                  <p className="text-xl font-medium text-white max-w-xs leading-snug">
                    First Floor, Annam Complex, near Guru Cinema & Aasife Biryani, Kalavasal, Madurai, Tamil Nadu, 625016
                  </p>
                  <a href="https://maps.app.goo.gl/ADAMFitnessStudio" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-primary text-xs font-black uppercase tracking-widest mt-4 hover:brightness-125 transition-all">
                    Show On Maps <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-6 group">
                <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center border border-primary/20 group-hover:bg-primary transition-all duration-300">
                  <MessageCircle className="w-6 h-6 text-primary group-hover:text-white transition-colors" />
                </div>
                <div>
                  <h4 className="font-bold text-gray-500 uppercase tracking-widest text-xs mb-2">Quick Chat</h4>
                  <a href="https://wa.me/919629528100" className="text-xl font-bold text-white hover:text-primary transition-colors">+91 96295 28100</a>
                  <p className="text-gray-500 text-sm mt-1">Available for membership inquiries via WhatsApp</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="bg-[#121212] p-8 md:p-12 rounded-[40px] border border-white/5 relative group"
          >
            <form className="space-y-6 relative z-10" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-gray-500 text-[10px] font-black uppercase tracking-[0.2em] mb-4">First Name</label>
                  <input type="text" placeholder="John" className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white focus:outline-none focus:border-primary transition-colors font-medium" />
                </div>
                <div>
                  <label className="block text-gray-500 text-[10px] font-black uppercase tracking-[0.2em] mb-4">Phone Number</label>
                  <input type="tel" placeholder="+91" className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white focus:outline-none focus:border-primary transition-colors font-medium" />
                </div>
              </div>
              
              <div>
                <label className="block text-gray-500 text-[10px] font-black uppercase tracking-[0.2em] mb-4">Message</label>
                <textarea rows="5" placeholder="I'm interested in joining ADAM Fitness Studio..." className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white focus:outline-none focus:border-primary transition-colors font-medium"></textarea>
              </div>
              
              <motion.button 
                 whileHover={{ scale: 1.02 }}
                 whileTap={{ scale: 0.98 }}
                 className="w-full btn-primary py-5 rounded-3xl flex items-center justify-center gap-3 font-black uppercase tracking-widest"
              >
                 Send Inquiry <Send className="w-5 h-5" />
              </motion.button>
              
              <p className="text-center text-gray-600 text-[10px] font-bold uppercase tracking-[0.2em]">We'll respond within 24 hours</p>
            </form>
          </motion.div>
        </div>
        
        {/* Map Section */}
        <motion.div 
           initial={{ opacity: 0 }}
           whileInView={{ opacity: 1 }}
           className="mt-24 h-[500px] w-full rounded-[40px] overflow-hidden border border-white/10 shadow-2xl relative"
        >
          {/* Embedding a Placeholder Map - user requires embedded google maps */}
          <iframe 
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15721.493931674393!2d78.09341071192518!3d9.902826720444158!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b00cfdc69e5d4e1%3A0x6a0a099a831e5f5f!2sKalavasal%2C%20Madurai%2C%20Tamil%20Nadu!5e0!3m2!1sen!2sin!4v1711718000000!5m2!1sen!2sin" 
            width="100%" 
            height="100%" 
            style={{ border: 0, filter: 'invert(90%) hue-rotate(180deg) contrast(110%)' }} 
            allowFullScreen="" 
            loading="lazy" 
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
          <div className="absolute top-4 left-4 bg-black/80 backdrop-blur-md px-6 py-3 rounded-full border border-primary/20">
             <span className="text-xs font-black uppercase tracking-widest text-white">Find Us In <span className="text-primary italic">Madurai</span></span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
