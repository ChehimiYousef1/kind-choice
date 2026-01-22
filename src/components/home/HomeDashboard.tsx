import { motion } from 'framer-motion';
import { Shield, Leaf, MessageCircle, TrendingUp } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useModestyStore } from '@/lib/store';

interface HomeDashboardProps {
  onUrgeSupport: () => void;
}

export function HomeDashboard({ onUrgeSupport }: HomeDashboardProps) {
  const { commitment, getDaysInCommitment } = useModestyStore();
  const days = getDaysInCommitment();
  
  // Progress phase based on days
  const getPhase = () => {
    if (days < 7) return { label: 'Early adaptation', color: 'text-destructive' };
    if (days < 21) return { label: 'Building momentum', color: 'text-[hsl(var(--accent-foreground))]' };
    if (days < 60) return { label: 'Stabilizing', color: 'text-primary' };
    return { label: 'Thriving', color: 'text-[hsl(var(--sage-foreground))]' };
  };
  
  const phase = getPhase();

  return (
    <motion.div 
      className="min-h-screen bg-background p-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <div className="max-w-md mx-auto space-y-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center justify-between"
        >
          <div>
            <h1 className="text-2xl font-bold text-foreground">Modesty</h1>
            <p className="text-sm text-muted-foreground">Your commitment companion</p>
          </div>
          <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
            <Shield className="w-5 h-5 text-primary" />
          </div>
        </motion.div>

        {/* Main progress card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="glass-card p-8 text-center space-y-4"
        >
          {/* Days counter */}
          <div className="relative">
            <motion.div
              className="w-32 h-32 mx-auto rounded-full bg-gradient-to-br from-primary/20 to-[hsl(var(--sage)/.5)] flex items-center justify-center"
              animate={{ scale: [1, 1.02, 1] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            >
              <div className="w-28 h-28 rounded-full bg-card flex flex-col items-center justify-center shadow-inner">
                <span className="text-4xl font-bold text-foreground">{days}</span>
                <span className="text-sm text-muted-foreground">days</span>
              </div>
            </motion.div>
            
            {/* Floating leaf icon */}
            <motion.div
              className="absolute -top-2 -right-2"
              animate={{ rotate: [0, 10, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            >
              <div className="w-10 h-10 rounded-xl bg-[hsl(var(--sage))] flex items-center justify-center">
                <Leaf className="w-5 h-5 text-[hsl(var(--sage-foreground))]" />
              </div>
            </motion.div>
          </div>

          {/* Phase indicator */}
          <div className="space-y-2">
            <div className="flex items-center justify-center gap-2">
              <TrendingUp className={`w-4 h-4 ${phase.color}`} />
              <span className={`font-medium ${phase.color}`}>{phase.label}</span>
            </div>
            <p className="text-sm text-muted-foreground">
              {commitment.durationDays - days} days remaining
            </p>
          </div>
        </motion.div>

        {/* Status card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="glass-card p-5 flex items-center justify-between"
        >
          <div className="flex items-center gap-3">
            <div className="w-3 h-3 rounded-full bg-primary animate-pulse" />
            <span className="text-foreground font-medium">Protection Active</span>
          </div>
          <Shield className="w-5 h-5 text-primary" />
        </motion.div>

        {/* Identity reminder */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-[hsl(var(--calm-blue)/.5)] rounded-2xl p-5"
        >
          <p className="text-sm text-[hsl(var(--calm-blue-foreground))] text-center">
            Remember: You want to be someone who{' '}
            <span className="font-semibold">{commitment.identity}</span>.
          </p>
        </motion.div>

        {/* Action buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="space-y-3"
        >
          <Button 
            variant="glow" 
            size="lg" 
            onClick={onUrgeSupport}
            className="w-full"
          >
            <MessageCircle className="w-5 h-5 mr-2" />
            I Feel an Urge
          </Button>
          
          <Button 
            variant="outline" 
            size="lg" 
            className="w-full"
          >
            How This Helps Me
          </Button>
        </motion.div>
      </div>
    </motion.div>
  );
}
