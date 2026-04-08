import { motion } from 'framer-motion';
import { Users, Sparkles, MapPin, DollarSign, CloudRain } from 'lucide-react';

const FeatureCard = ({ icon: Icon, title, description, index }) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.5, delay: index * 0.1 }}
    viewport={{ once: true }}
    className="relative group p-8 rounded-3xl bg-secondary-light border border-white/5 hover:border-primary/20 transition-all duration-300"
  >
    <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
      <Icon className="w-24 h-24 text-primary" />
    </div>
    
    <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-primary transition-colors duration-300">
      <Icon className="w-8 h-8 text-primary group-hover:text-white transition-colors duration-300" />
    </div>
    
    <h3 className="text-2xl font-bold mb-4 uppercase tracking-tighter">{title}</h3>
    <p className="text-gray-400 font-medium leading-relaxed">{description}</p>
    
    <div className="absolute bottom-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-primary/50 to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-500"></div>
  </motion.div>
);

const Features = () => {
  const features = [
    {
      icon: Users,
      title: "Friendly Trainers",
      description: "Our certified trainers are not just coaches; they're your transformation partners. Supportive, professional, and here to push you to your limits."
    },
    {
      icon: Sparkles,
      title: "Clean Equipment",
      description: "We maintain hygiene at the highest standards. Regularly sanitized equipment for a safe and healthy workout environment."
    },
    {
      icon: MapPin,
      title: "Peaceful Location",
      description: "Located at Kalavasal, Madurai. A perfect spot with a focused, motivating atmosphere away from the city's chaos."
    },
    {
      icon: CloudRain,
      title: "Less Crowd",
      description: "Hate waiting for machines? We manage our members carefully to ensure you get more workout time and less waiting time."
    },
    {
      icon: DollarSign,
      title: "Budget Friendly",
      description: "Premium fitness shouldn't break the bank. Get world-class coaching and facilities for just ₹1000/month."
    }
  ];

  return (
    <section id="features" className="py-24 bg-black relative overflow-hidden">
      {/* Background patterns */}
      <div className="absolute top-0 left-0 w-full h-full opacity-5 pointer-events-none">
         <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary rounded-full blur-[150px]"></div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-20">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-black mb-4 uppercase tracking-tighter"
          >
            Why Choose <span className="text-primary italic">ADAM</span>?
          </motion.h2>
          <motion.div 
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="w-24 h-1 bg-primary mx-auto mb-6"
          />
          <p className="text-gray-400 max-w-2xl mx-auto uppercase tracking-widest text-sm font-bold">
            Redefining fitness in Madurai with a premium experience
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {features.map((feature, i) => (
            <FeatureCard key={i} {...feature} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
