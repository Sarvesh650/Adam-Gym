import { motion } from 'framer-motion';
import { Target, Users2, Trophy, Clock4 } from 'lucide-react';

const TrainerCard = ({ name, role, image, index }) => (
  <motion.div
    initial={{ opacity: 0, scale: 0.9 }}
    whileInView={{ opacity: 1, scale: 1 }}
    transition={{ duration: 0.5, delay: index * 0.1 }}
    viewport={{ once: true }}
    className="group relative h-96 w-full rounded-2xl overflow-hidden overflow-hidden transition-all duration-300 transform hover:-translate-y-2"
  >
    <img src={image} alt={name} className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
    <div className="absolute inset-x-0 bottom-0 p-6 bg-gradient-to-t from-black via-black/80 to-transparent">
      <h3 className="text-xl font-black text-white uppercase tracking-tighter">{name}</h3>
      <p className="text-primary font-bold tracking-widest text-[10px] sm:text-xs">{role}</p>
    </div>
  </motion.div>
);

const About = () => {
  const trainers = [
    {
      name: "Trainer Adam",
      role: "Lead Transformation Specialist",
      image: "https://images.unsplash.com/photo-1594381898411-846e7d193883?q=80&w=1974&auto=format&fit=crop"
    },
    {
      name: "Dinesh K",
      role: "Body Recomposition Expert",
      image: "https://images.unsplash.com/photo-1549476464-37392f717551?q=80&w=1974&auto=format&fit=crop"
    },
    {
       name: "Karthik Raja",
       role: "Strength & Conditioning Coach",
       image: "https://images.unsplash.com/photo-1637666062717-1c6bcfa4a4df?q=80&w=2070&auto=format&fit=crop"
    }
  ];

  return (
    <section id="about" className="py-24 bg-black relative">
       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 mb-24 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-black mb-8 uppercase tracking-tighter leading-none">
              A <span className="text-primary italic">Unisex</span> Sanctuary for <br />
              Personal Transformation
            </h2>
            <p className="text-gray-400 text-lg mb-10 leading-relaxed font-medium">
              We provide a positive and motivating environment where everyone is welcome. Whether you are a beginner or an experienced athlete, our supportive trainers are here to guide you through every step of your fitness journey.
            </p>
            
            <div className="grid grid-cols-2 gap-8">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-primary/10 rounded-2xl">
                  <Target className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h4 className="font-black uppercase tracking-tight text-sm">Goal Based</h4>
                  <p className="text-gray-500 text-xs">Precise tracking</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="p-3 bg-white/5 rounded-2xl">
                  <Users2 className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h4 className="font-black uppercase tracking-tight text-sm">Unisex Hub</h4>
                  <p className="text-gray-500 text-xs">Inclusive for all</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="p-3 bg-white/5 rounded-2xl">
                  <Trophy className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h4 className="font-black uppercase tracking-tight text-sm">Results Driven</h4>
                  <p className="text-gray-500 text-xs">4.9/5 satisfaction</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="p-3 bg-white/5 rounded-2xl">
                  <Clock4 className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h4 className="font-black uppercase tracking-tight text-sm">Open 5:30-23:00</h4>
                  <p className="text-gray-500 text-xs">Flexible timings</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="grid grid-cols-2 gap-4"
          >
            <div className="space-y-4 pt-12">
              <div className="h-64 rounded-3xl overflow-hidden shadow-2xl">
                <img src="https://images.unsplash.com/photo-1541534741688-6078c64b5ca5?q=80&w=2069&auto=format&fit=crop" className="w-full h-full object-cover" alt="Gym lifestyle" />
              </div>
              <div className="h-80 rounded-3xl overflow-hidden shadow-2xl">
                <img src="https://images.unsplash.com/photo-1593079831268-3381b0db4a77?q=80&w=2069&auto=format&fit=crop" className="w-full h-full object-cover" alt="Gym layout" />
              </div>
            </div>
            <div className="space-y-4">
              <div className="h-80 rounded-3xl overflow-hidden shadow-2xl relative">
                <img src="https://images.unsplash.com/photo-1571902943202-507ec2618e8f?q=80&w=1975&auto=format&fit=crop" className="w-full h-full object-cover" alt="Gym atmosphere" />
                <div className="absolute inset-0 bg-primary/20 mix-blend-overlay"></div>
              </div>
              <div className="h-64 rounded-3xl overflow-hidden shadow-2xl">
                <img src="https://images.unsplash.com/photo-1623874514711-0f321325f318?q=80&w=2070&auto=format&fit=crop" className="w-full h-full object-cover" alt="Strength section" />
              </div>
            </div>
          </motion.div>
        </div>

        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-black mb-4 uppercase tracking-tighter">
            Our Expert <span className="text-primary italic">Trainers</span>
          </h2>
          <p className="text-gray-400 uppercase tracking-[0.2em] font-bold text-xs">The mentors behind your growth</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {trainers.map((trainer, i) => (
            <TrainerCard key={i} {...trainer} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
