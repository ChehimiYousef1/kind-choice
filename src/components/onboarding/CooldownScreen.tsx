import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { Clock, X, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface CooldownScreenProps {
  onActivate: () => void;
  onCancel: () => void;
  durationDays: number;
}

export function CooldownScreen({ onActivate, onCancel, durationDays }: CooldownScreenProps) {
  // For demo purposes, using a shorter countdown (72 seconds instead of 72 hours)
  const [countdown, setCountdown] = useState(72);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          setIsReady(true);
          clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formatTime = (seconds: number) => {
    const hrs = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    
    if (hrs > 0) {
      return `${hrs}h ${mins}m ${secs}s`;
    }
    return `${mins}m ${secs}s`;
  };

  // Calculate progress percentage
  const progress = ((72 - countdown) / 72) * 100;

  return (
    <motion.div 
      className="min-h-screen flex flex-col items-center justify-center p-6 bg-background"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <div className="max-w-md w-full space-y-8">
        {/* Animated countdown circle */}
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", duration: 0.6 }}
          className="mx-auto relative"
        >
          <div className="w-40 h-40 relative">
            {/* Background circle */}
            <svg className="w-full h-full -rotate-90">
              <circle
                cx="80"
                cy="80"
                r="70"
                fill="none"
                stroke="hsl(var(--muted))"
                strokeWidth="8"
              />
              {/* Progress circle */}
              <motion.circle
                cx="80"
                cy="80"
                r="70"
                fill="none"
                stroke="hsl(var(--primary))"
                strokeWidth="8"
                strokeLinecap="round"
                strokeDasharray={440}
                strokeDashoffset={440 - (440 * progress) / 100}
                initial={{ strokeDashoffset: 440 }}
                animate={{ strokeDashoffset: 440 - (440 * progress) / 100 }}
                transition={{ duration: 0.5 }}
              />
            </svg>
            
            {/* Center content */}
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              {isReady ? (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="w-12 h-12 rounded-full bg-primary flex items-center justify-center"
                >
                  <Check className="w-6 h-6 text-primary-foreground" />
                </motion.div>
              ) : (
                <>
                  <Clock className="w-6 h-6 text-primary mb-1" />
                  <span className="text-2xl font-bold text-foreground">
                    {formatTime(countdown)}
                  </span>
                </>
              )}
            </div>
          </div>
        </motion.div>

        {/* Title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-center"
        >
          <h2 className="text-2xl font-semibold text-foreground mb-2">
            {isReady ? 'Ready to activate' : 'Reflection period'}
          </h2>
          <p className="text-muted-foreground">
            {isReady 
              ? 'Your commitment is ready to begin'
              : 'Take this time to reflect calmly'
            }
          </p>
        </motion.div>

        {/* Info card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="glass-card p-6 space-y-4"
        >
          <div className="flex items-center justify-between">
            <span className="text-muted-foreground">Commitment duration</span>
            <span className="font-semibold text-foreground">{durationDays} days</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-muted-foreground">Status</span>
            <span className={`font-semibold ${isReady ? 'text-primary' : 'text-destructive'}`}>
              {isReady ? 'Ready' : 'Waiting'}
            </span>
          </div>
        </motion.div>

        {/* Message */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="bg-calm-blue/50 rounded-xl p-4"
        >
          <p className="text-sm text-calm-blue-foreground text-center">
            {isReady 
              ? 'You\'ve had time to think. Ready to begin your journey?'
              : 'This waiting period ensures you\'re making a thoughtful decision, not an impulsive one.'
            }
          </p>
        </motion.div>

        {/* Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="space-y-3"
        >
          <Button 
            variant="glow" 
            size="lg" 
            onClick={onActivate}
            disabled={!isReady}
            className="w-full"
          >
            {isReady ? 'Activate Commitment' : 'Waiting...'}
          </Button>
          
          <Button 
            variant="ghost" 
            size="lg" 
            onClick={onCancel}
            className="w-full text-muted-foreground"
          >
            <X className="w-4 h-4 mr-2" />
            Cancel Commitment
          </Button>
        </motion.div>
      </div>
    </motion.div>
  );
}
