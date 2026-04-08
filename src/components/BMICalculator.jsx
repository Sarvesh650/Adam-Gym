import { useState } from 'react';
import { motion } from 'framer-motion';
import { Calculator, RotateCcw, Activity } from 'lucide-react';

const BMICalculator = () => {
  const [weight, setWeight] = useState('');
  const [height, setHeight] = useState('');
  const [bmi, setBmi] = useState(null);
  const [message, setMessage] = useState('');

  const calculateBmi = () => {
    if (height && weight) {
      const heightInMeters = height / 100;
      const bmiValue = (weight / (heightInMeters * heightInMeters)).toFixed(1);
      setBmi(bmiValue);
      
      if (bmiValue < 18.5) {
        setMessage('Underweight');
      } else if (bmiValue >= 18.5 && bmiValue <= 24.9) {
        setMessage('Normal Weight');
      } else if (bmiValue >= 25 && bmiValue <= 29.9) {
        setMessage('Overweight');
      } else {
        setMessage('Obese');
      }
    }
  };

  const reset = () => {
    setWeight('');
    setHeight('');
    setBmi(null);
    setMessage('');
  };

  return (
    <section id="bmi" className="py-24 bg-secondary overflow-hidden relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 flex flex-col lg:flex-row items-center gap-16">
        <motion.div
           initial={{ opacity: 0, x: -50 }}
           whileInView={{ opacity: 1, x: 0 }}
           transition={{ duration: 0.8 }}
           viewport={{ once: true }}
           className="lg:w-1/2"
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="p-3 bg-primary/10 rounded-2xl">
              <Calculator className="w-8 h-8 text-primary" />
            </div>
            <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tighter leading-none">
              Calculate Your <span className="text-primary italic">BMI</span>
            </h2>
          </div>
          <p className="text-gray-400 text-lg mb-10 leading-relaxed font-medium">
            BMI is a simple index of weight-for-height that is commonly used to classify underweight, overweight and obesity in adults. Know your starting point to reach your target goals at ADAM.
          </p>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-6 bg-black/40 border border-white/5 rounded-3xl">
              <h4 className="font-bold uppercase text-xs tracking-widest text-gray-500 mb-2">BMI Categories</h4>
              <ul className="space-y-2">
                <li className="flex justify-between text-sm"><span className="text-gray-400">Underweight</span><span className="text-white font-bold">&lt; 18.5</span></li>
                <li className="flex justify-between text-sm"><span className="text-primary font-bold">Normal</span><span className="text-white font-bold">18.5 - 24.9</span></li>
                <li className="flex justify-between text-sm"><span className="text-gray-400">Overweight</span><span className="text-white font-bold">25.0 - 29.9</span></li>
                <li className="flex justify-between text-sm"><span className="text-gray-400">Obesity</span><span className="text-white font-bold">&gt; 30.0</span></li>
              </ul>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="lg:w-1/2 w-full"
        >
          <div className="bg-gradient-to-br from-black to-secondary-light p-10 rounded-[40px] border border-primary/20 shadow-2xl relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-8 opacity-5">
               <Activity className="w-32 h-32 text-primary" />
            </div>
            
            <div className="space-y-8 relative z-10">
              <div>
                <label className="block text-gray-400 text-xs font-black uppercase tracking-widest mb-4">Height (cm)</label>
                <input 
                  type="number" 
                  value={height}
                  onChange={(e) => setHeight(e.target.value)}
                  placeholder="e.g. 175" 
                  className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white focus:outline-none focus:border-primary transition-colors text-lg font-bold"
                />
              </div>
              <div>
                <label className="block text-gray-400 text-xs font-black uppercase tracking-widest mb-4">Weight (kg)</label>
                <input 
                  type="number" 
                  value={weight}
                  onChange={(e) => setWeight(e.target.value)}
                  placeholder="e.g. 70" 
                  className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white focus:outline-none focus:border-primary transition-colors text-lg font-bold"
                />
              </div>
              
              <div className="flex gap-4">
                <button 
                  onClick={calculateBmi}
                  className="flex-1 btn-primary py-4 rounded-2xl flex items-center justify-center gap-2"
                >
                  Calculate Now
                </button>
                <button 
                  onClick={reset}
                  className="p-4 bg-white/5 border border-white/10 rounded-2xl text-white hover:bg-white/10 transition-all active:scale-95"
                >
                  <RotateCcw className="w-6 h-6" />
                </button>
              </div>

              {bmi && (
                <motion.div 
                   initial={{ opacity: 0, scale: 0.9 }}
                   animate={{ opacity: 1, scale: 1 }}
                   className="mt-8 p-8 border-2 border-primary/30 rounded-3xl bg-primary/5 text-center group-hover:border-primary transition-colors"
                >
                  <span className="text-gray-400 text-[10px] uppercase tracking-widest block mb-1 font-black">Your Result</span>
                  <div className="text-5xl font-black text-white mb-2">{bmi}</div>
                  <div className={`font-black uppercase tracking-tighter text-xl ${message === 'Normal Weight' ? 'text-primary animate-pulse' : 'text-primary'}`}>
                    {message}
                  </div>
                </motion.div>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default BMICalculator;
