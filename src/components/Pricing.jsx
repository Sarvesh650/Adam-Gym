import { motion } from 'framer-motion';
import { Check, Send, Award } from 'lucide-react';

const Pricing = () => {
  const plans = [
    {
      name: "Basic",
      price: "1000",
      bestValue: true,
      features: [
        "Full Gym Access",
        "Expert Trainer Support",
        "Modern Equipment",
        "Locker Facilities",
        "Personalized Training",
        "Clean Environment"
      ]
    },
    {
      name: "Other Gyms",
      price: "2500+",
      bestValue: false,
      features: [
         "Gym Access Only",
         "Extra for Trainers",
         "Crowded Machines",
         "Maintenance Issues",
         "Variable Fees",
         "Basic Facilities"
      ]
    }
  ];

  return (
    <section id="pricing" className="py-24 bg-secondary overflow-hidden relative">
      {/* Decorative light effect */}
      <div className="absolute top-1/4 right-0 w-80 h-80 bg-primary/10 rounded-full blur-[100px]"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        <motion.h2 
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-black mb-4 uppercase tracking-tighter"
        >
          Membership <span className="text-primary italic">Plans</span>
        </motion.h2>
        <p className="text-gray-400 mb-16 uppercase tracking-widest text-sm font-bold">
          High-end quality at an affordable price
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto items-center">
          {plans.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, x: i === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, type: "spring" }}
              viewport={{ once: true }}
              className={`relative p-10 rounded-[35px] border ${
                plan.bestValue 
                  ? 'bg-black border-primary scale-110 z-20 shadow-[0_0_40px_-10px_rgba(255,0,0,0.4)]' 
                  : 'bg-secondary-light border-white/10 scale-95 opacity-80 z-10'
              }`}
            >
              {plan.bestValue && (
                <div className="absolute -top-5 left-1/2 -translate-x-1/2 bg-primary text-white text-[10px] font-black uppercase tracking-[0.2em] px-6 py-2 rounded-full flex items-center gap-1">
                  <Award className="w-3 h-3" />
                  Best Value
                </div>
              )}
              
              <h3 className="text-2xl font-black uppercase tracking-tighter mb-2">{plan.name}</h3>
              <div className="flex items-end justify-center gap-1 mb-8">
                <span className="text-5xl font-black text-white">₹{plan.price}</span>
                <span className="text-gray-500 mb-1 font-bold">/m</span>
              </div>
              
              <ul className="text-left space-y-4 mb-10">
                {plan.features.map((feature, j) => (
                  <li key={j} className="flex items-center gap-3 text-sm text-gray-300 font-medium">
                    <div className={`p-1 rounded-full ${plan.bestValue ? 'bg-primary/20' : 'bg-gray-800'}`}>
                      <Check className={`w-3 h-3 ${plan.bestValue ? 'text-primary' : 'text-gray-400'}`} />
                    </div>
                    {feature}
                  </li>
                ))}
              </ul>
              
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`w-full py-4 rounded-2xl font-black uppercase tracking-widest transition-all ${
                  plan.bestValue ? 'btn-primary' : 'bg-white/5 border border-white/20 text-white'
                }`}
              >
                {plan.bestValue ? 'Get Started' : 'Join Now'}
              </motion.button>
            </motion.div>
          ))}
        </div>
        
        <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="mt-20 p-8 border border-white/5 rounded-3xl bg-black inline-block"
        >
          <div className="flex items-center gap-6">
            <div className="text-left hidden sm:block">
              <p className="text-white text-lg font-bold">Save More Than <span className="text-primary italic">₹18,000</span> Annually</p>
              <p className="text-gray-500 text-sm">Compared to other fitness centers in Kalavasal.</p>
            </div>
            <div className="h-10 w-[2px] bg-white/10 hidden sm:block" />
            <motion.a 
              href="https://wa.me/919629528100" 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center gap-2 text-primary font-black uppercase tracking-widest hover:brightness-125 transition-all"
            >
              Ask For Yearly Plan
              <Send className="w-5 h-5" />
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Pricing;
