import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Lock, Shield } from 'lucide-react';

interface FinalCTASectionProps {
  onJoin: () => void;
}

export function FinalCTASection({ onJoin }: FinalCTASectionProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="py-24 px-6 relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0 bg-gradient-to-t from-primary/5 to-transparent" />
      <motion.div
        className="absolute top-10 left-1/4 w-40 h-40 rounded-full bg-primary/10 blur-3xl"
        animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
        transition={{ duration: 8, repeat: Infinity }}
      />
      <motion.div
        className="absolute bottom-10 right-1/4 w-32 h-32 rounded-full bg-sage/20 blur-3xl"
        animate={{ scale: [1, 1.3, 1], opacity: [0.2, 0.4, 0.2] }}
        transition={{ duration: 6, repeat: Infinity }}
      />

      <div className="max-w-2xl mx-auto text-center space-y-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.6 }}
          className="w-20 h-20 mx-auto rounded-2xl bg-primary/10 flex items-center justify-center"
        >
          <Shield className="w-10 h-10 text-primary" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2, duration: 0.6 }}
        >
          <Button 
            variant="glow" 
            size="lg" 
            onClick={onJoin}
            className="text-lg px-10 py-7"
          >
            <Lock className="w-5 h-5 mr-2" />
            Join Anonymously & Commit
          </Button>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="text-sm text-muted-foreground max-w-md mx-auto"
        >
          This app does not judge you.<br />
          It simply remembers your decision when you are tempted to forget it.
        </motion.p>
      </div>
    </section>
  );
}
