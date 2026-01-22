import { motion } from 'framer-motion';
import { Info, ArrowRight, X } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface TransparencyScreenProps {
  onUnderstand: () => void;
  onExit: () => void;
}

export function TransparencyScreen({ onUnderstand, onExit }: TransparencyScreenProps) {
  return (
    <motion.div 
      className="min-h-screen flex flex-col items-center justify-center p-6 bg-background"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <div className="max-w-md w-full space-y-8">
        {/* Header icon */}
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", duration: 0.6 }}
          className="mx-auto w-20 h-20 rounded-2xl bg-calm-blue flex items-center justify-center"
        >
          <Info className="w-10 h-10 text-calm-blue-foreground" />
        </motion.div>

        {/* Title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-center"
        >
          <h2 className="text-2xl font-semibold text-foreground mb-2">
            Before we begin
          </h2>
          <p className="text-muted-foreground">
            A moment of transparency
          </p>
        </motion.div>

        {/* Main content card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="glass-card p-6 space-y-4"
        >
          <p className="text-foreground leading-relaxed">
            This app is intentionally harder to disable once active.
          </p>
          <p className="text-muted-foreground text-sm leading-relaxed">
            You will always be able to exit — but not instantly or impulsively. 
            This is by design, to help protect your commitment.
          </p>
          
          {/* Highlight box */}
          <div className="bg-secondary/50 rounded-xl p-4 border border-secondary-foreground/10">
            <p className="text-sm text-secondary-foreground">
              Think of it like a cooling-off period before making important decisions.
            </p>
          </div>
        </motion.div>

        {/* Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="space-y-3"
        >
          <Button 
            variant="glow" 
            size="lg" 
            onClick={onUnderstand}
            className="w-full"
          >
            I Understand
            <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
          
          <Button 
            variant="ghost" 
            size="lg" 
            onClick={onExit}
            className="w-full text-muted-foreground"
          >
            <X className="w-4 h-4 mr-2" />
            Exit App
          </Button>
        </motion.div>
      </div>
    </motion.div>
  );
}
