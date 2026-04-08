import { motion } from 'framer-motion';
import { ChevronRight, PhoneCall } from 'lucide-react';

const Hero = () => {
  return (
    <section 
      id="home"
      className="relative h-screen min-h-[700px] flex items-center justify-center overflow-hidden bg-gym-hero bg-cover bg-center"
    >
      {/* Background Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent"></div>
      
      {/* Visual Effect Decorator */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.5, repeat: Infinity, repeatType: "reverse" }}
        className="absolute top-1/4 -right-20 w-80 h-80 bg-primary/10 rounded-full blur-[100px]"
      />
      <motion.div 
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 2, repeat: Infinity, repeatType: "reverse" }}
        className="absolute bottom-1/4 -left-20 w-60 h-60 bg-primary/20 rounded-full blur-[80px]"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center z-10 pt-20">
        <motion.div
           initial={{ opacity: 0, y: 30 }}
           whileInView={{ opacity: 1, y: 0 }}
           transition={{ duration: 0.8 }}
           viewport={{ once: true }}
        >
          <motion.span 
            initial={{ letterSpacing: "0.5em", opacity: 0 }}
            animate={{ letterSpacing: "0.1em", opacity: 1 }}
            transition={{ duration: 1 }}
            className="inline-block px-4 py-1 border border-primary/40 bg-primary/10 text-primary text-xs font-bold uppercase tracking-widest rounded-full mb-6"
          >
            Best Unisex Gym in Madurai
          </motion.span>
          
          <h1 className="text-5xl md:text-8xl font-black font-outfit uppercase tracking-tighter leading-none mb-6">
            Transform Your <br />
            <span className="text-primary italic">Body</span> at ADAM
          </h1>
          
          <p className="max-w-2xl mx-auto text-lg md:text-xl text-gray-300 font-medium leading-relaxed mb-10">
            Affordable. Clean. Friendly Trainers. Less Crowd. <br />
            Everything you need for a legendary transformation starting from <span className="text-primary font-bold">₹1000/month</span>.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <motion.a
               href="#pricing"
               whileHover={{ scale: 1.05 }}
               whileTap={{ scale: 0.95 }}
               className="btn-primary flex items-center gap-2 group w-full sm:w-auto justify-center"
            >
              Join Now
              <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </motion.a>
            <motion.a
               href="tel:09629528100"
               whileHover={{ scale: 1.05 }}
               whileTap={{ scale: 0.95 }}
               className="btn-outline flex items-center gap-2 group w-full sm:w-auto justify-center"
            >
              Call Now
              <PhoneCall className="w-5 h-5" />
            </motion.a>
          </div>
        </motion.div>
      </div>

      {/* Floating Elements */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center animate-bounce opacity-30">
        <span className="text-[10px] uppercase tracking-widest mb-2">Scroll Down</span>
        <div className="w-[2px] h-10 bg-primary"></div>
      </div>
    </section>
  );
};

export default Hero;
