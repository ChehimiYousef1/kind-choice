import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { AlertCircle, Lock, Clock, Trash2 } from 'lucide-react';

export function WarningSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const warnings = [
    { icon: Lock, text: "This app will resist impulsive quitting" },
    { icon: Clock, text: "Regret takes time, not seconds" },
    { icon: Trash2, text: "Deleting the app will not erase your decision" },
  ];

  return (
    <section ref={ref} className="py-24 px-6 bg-card/50">
      <div className="max-w-2xl mx-auto space-y-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center space-y-4"
        >
          <div className="w-14 h-14 mx-auto rounded-2xl bg-amber-500/10 flex items-center justify-center">
            <AlertCircle className="w-7 h-7 text-amber-500" />
          </div>
          <h2 className="text-3xl font-bold text-foreground">
            Important Warning
          </h2>
          <p className="text-muted-foreground">(Read Carefully)</p>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="text-center text-foreground font-medium"
        >
          Once you commit:
        </motion.p>

        <div className="space-y-3">
          {warnings.map((warning, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.3 + index * 0.15, duration: 0.5 }}
              className="flex items-center gap-4 p-5 rounded-2xl bg-amber-500/5 border border-amber-500/20"
            >
              <warning.icon className="w-5 h-5 text-amber-500 flex-shrink-0" />
              <span className="text-foreground">{warning.text}</span>
            </motion.div>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="text-center text-amber-500 font-medium"
        >
          This is intentional.
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 1, duration: 0.6 }}
          className="text-center space-y-2 pt-4"
        >
          <p className="text-muted-foreground">Do not join if you are unsure.</p>
          <p className="text-muted-foreground">Do not join out of curiosity.</p>
          <p className="text-foreground font-semibold pt-2">
            Join only if you are ready to protect your future self.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
