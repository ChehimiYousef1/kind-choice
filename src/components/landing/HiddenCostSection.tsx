import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { AlertTriangle, Focus, Zap, Heart, Brain, Users, Frown } from 'lucide-react';

export function HiddenCostSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const effects = [
    { icon: Focus, text: "Reduce focus and motivation" },
    { icon: Zap, text: "Rewire dopamine response" },
    { icon: Heart, text: "Create unrealistic expectations" },
    { icon: Frown, text: "Increase anxiety and isolation" },
    { icon: Brain, text: "Weaken self-discipline" },
    { icon: Users, text: "Make real connection feel harder" },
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
          <div className="w-14 h-14 mx-auto rounded-2xl bg-destructive/10 flex items-center justify-center">
            <AlertTriangle className="w-7 h-7 text-destructive" />
          </div>
          <h2 className="text-3xl font-bold text-foreground">
            The Hidden Cost of Pornography
          </h2>
          <p className="text-muted-foreground">
            Pornography slowly changes how the brain works.
          </p>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="text-center text-foreground"
        >
          Over time it can:
        </motion.p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {effects.map((effect, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.3 + index * 0.08, duration: 0.5 }}
              className="flex items-center gap-3 p-4 rounded-xl bg-card border border-border/50"
            >
              <effect.icon className="w-5 h-5 text-muted-foreground flex-shrink-0" />
              <span className="text-sm text-foreground">{effect.text}</span>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="text-center pt-4 space-y-2"
        >
          <p className="text-foreground font-medium">The most dangerous part?</p>
          <p className="text-destructive/80">You don't feel the damage immediately.</p>
        </motion.div>
      </div>
    </section>
  );
}
