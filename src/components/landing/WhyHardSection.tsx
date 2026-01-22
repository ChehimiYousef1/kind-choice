import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { RefreshCw, Repeat, Clock } from 'lucide-react';

export function WhyHardSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const reasons = [
    { icon: RefreshCw, text: "Triggers are everywhere" },
    { icon: Repeat, text: "One moment of weakness resets everything" },
    { icon: Clock, text: '"I\'ll stop tomorrow" becomes a loop' },
  ];

  return (
    <section ref={ref} className="py-24 px-6 bg-card/50">
      <div className="max-w-2xl mx-auto text-center space-y-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="space-y-4"
        >
          <h2 className="text-3xl font-bold text-foreground">
            Why It's Hard to Quit Alone
          </h2>
          <p className="text-muted-foreground">Most people fail because:</p>
        </motion.div>

        <div className="space-y-4">
          {reasons.map((reason, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: 0.2 + index * 0.15, duration: 0.5 }}
              className="p-5 rounded-2xl bg-background border border-border/50"
            >
              <div className="flex items-center justify-center gap-3">
                <reason.icon className="w-5 h-5 text-primary" />
                <span className="text-foreground">{reason.text}</span>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.7, duration: 0.6 }}
          className="text-primary font-medium text-lg pt-4"
        >
          This app exists to protect future you from present impulses.
        </motion.p>
      </div>
    </section>
  );
}
