import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Target, Brain, Shield } from 'lucide-react';

export function WhyExistsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const reasons = [
    { icon: Brain, text: "Willpower alone is not enough" },
    { icon: Target, text: "Motivation fades" },
    { icon: Shield, text: "Decisions made in weakness destroy goals made in strength" },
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
            Why This App Exists
          </h2>
          <p className="text-xl text-muted-foreground">
            Pornography has become normal.<br />
            <span className="text-foreground font-medium">Its damage has not.</span>
          </p>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="text-muted-foreground"
        >
          This app exists because:
        </motion.p>

        <div className="space-y-4">
          {reasons.map((reason, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.3 + index * 0.1, duration: 0.5 }}
              className="flex items-center gap-4 p-4 rounded-2xl bg-background/50 border border-border/50"
            >
              <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                <reason.icon className="w-5 h-5 text-primary" />
              </div>
              <span className="text-foreground text-left">{reason.text}</span>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="pt-4 space-y-2"
        >
          <p className="text-muted-foreground">This is not a motivation app.</p>
          <p className="text-foreground font-semibold text-lg">This is a commitment system.</p>
        </motion.div>
      </div>
    </section>
  );
}
