import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Sparkles, Brain, Heart, Zap, Star, Users, Leaf } from 'lucide-react';

export function BenefitsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const benefits = [
    { icon: Brain, text: "Clearer thinking" },
    { icon: Heart, text: "Better emotional control" },
    { icon: Star, text: "Stronger confidence" },
    { icon: Zap, text: "Increased energy" },
    { icon: Sparkles, text: "More respect for themselves" },
    { icon: Users, text: "Healthier relationships" },
  ];

  return (
    <section ref={ref} className="py-24 px-6">
      <div className="max-w-2xl mx-auto space-y-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center space-y-4"
        >
          <div className="w-14 h-14 mx-auto rounded-2xl bg-sage/30 flex items-center justify-center">
            <Leaf className="w-7 h-7 text-sage-foreground" />
          </div>
          <h2 className="text-3xl font-bold text-foreground">
            What Happens When You Quit
          </h2>
          <p className="text-muted-foreground">Many users report:</p>
        </motion.div>

        <div className="grid grid-cols-2 gap-4">
          {benefits.map((benefit, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.2 + index * 0.08, duration: 0.5 }}
              className="p-4 rounded-xl bg-sage/10 border border-sage/20 text-center"
            >
              <benefit.icon className="w-6 h-6 text-sage-foreground mx-auto mb-2" />
              <span className="text-sm text-foreground">{benefit.text}</span>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.7, duration: 0.6 }}
          className="text-center pt-4 space-y-2"
        >
          <p className="text-muted-foreground">Quitting doesn't make life perfect.</p>
          <p className="text-foreground font-medium">It makes you present enough to improve it.</p>
        </motion.div>
      </div>
    </section>
  );
}
