import { motion } from 'framer-motion';
import { MessageCircle } from 'lucide-react';

const WhatsAppButton = () => {
  return (
    <motion.a
      href="https://wa.me/919629528100?text=Hi ADAM Fitness, I'm interested in joining the gym!"
      target="_blank"
      rel="noopener noreferrer"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      className="fixed bottom-8 right-8 z-50 p-5 bg-[#25D366] rounded-full shadow-[0_10px_30px_-5px_#25D366aa] text-white flex items-center justify-center border-4 border-white/20"
    >
      <div className="absolute inset-0 bg-white rounded-full animate-ping opacity-20 pointer-events-none"></div>
      <MessageCircle className="w-8 h-8 fill-current" />
    </motion.a>
  );
};

export default WhatsAppButton;
