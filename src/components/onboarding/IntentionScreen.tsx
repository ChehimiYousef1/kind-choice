import { motion } from 'framer-motion';
import { useState } from 'react';
import { PenLine, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface IntentionScreenProps {
  onContinue: (intention: string) => void;
}

export function IntentionScreen({ onContinue }: IntentionScreenProps) {
  const [intention, setIntention] = useState('');
  const minLength = 20;
  const isValid = intention.trim().length >= minLength;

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
          className="mx-auto w-20 h-20 rounded-2xl bg-secondary flex items-center justify-center"
        >
          <PenLine className="w-10 h-10 text-secondary-foreground" />
        </motion.div>

        {/* Title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-center"
        >
          <h2 className="text-2xl font-semibold text-foreground mb-2">
            Your personal intention
          </h2>
          <p className="text-muted-foreground">
            In your own words, why is this important to you?
          </p>
        </motion.div>

        {/* Input section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="space-y-4"
        >
          <div className="glass-card p-1">
            <textarea
              value={intention}
              onChange={(e) => setIntention(e.target.value)}
              placeholder="Why do you want to reduce or stop watching pornography?"
              className="w-full h-40 p-5 bg-transparent rounded-xl resize-none text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
            />
          </div>
          
          {/* Character count */}
          <div className="flex justify-between items-center px-1">
            <p className={`text-sm transition-colors ${
              isValid ? 'text-primary' : 'text-muted-foreground'
            }`}>
              {isValid ? '✓ Looking good!' : `${minLength - intention.trim().length} more characters needed`}
            </p>
            <p className="text-sm text-muted-foreground">
              {intention.trim().length} characters
            </p>
          </div>
        </motion.div>

        {/* Encouragement */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="bg-calm-blue/50 rounded-xl p-4"
        >
          <p className="text-sm text-calm-blue-foreground text-center">
            This message will be shown to you during challenging moments. 
            Make it personal and meaningful.
          </p>
        </motion.div>

        {/* CTA Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
        >
          <Button 
            variant="glow" 
            size="lg" 
            onClick={() => onContinue(intention)}
            disabled={!isValid}
            className="w-full"
          >
            Continue
            <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        </motion.div>
      </div>
    </motion.div>
  );
}
