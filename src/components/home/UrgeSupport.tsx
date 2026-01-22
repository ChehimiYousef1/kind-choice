import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';
import { Wind, Footprints, Droplets, ArrowLeft, Heart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useModestyStore } from '@/lib/store';

interface UrgeSupportProps {
  onClose: () => void;
}

type SupportPhase = 'breathing' | 'grounding' | 'reminder' | 'complete';

export function UrgeSupport({ onClose }: UrgeSupportProps) {
  const { commitment } = useModestyStore();
  const [phase, setPhase] = useState<SupportPhase>('breathing');
  const [breathCount, setBreathCount] = useState(0);
  const [breathPhase, setBreathPhase] = useState<'inhale' | 'hold' | 'exhale'>('inhale');
  const [timer, setTimer] = useState(60);

  // Breathing cycle
  useEffect(() => {
    if (phase !== 'breathing') return;
    
    const breathCycle = () => {
      setBreathPhase('inhale');
      setTimeout(() => setBreathPhase('hold'), 4000);
      setTimeout(() => setBreathPhase('exhale'), 6000);
    };
    
    breathCycle();
    const interval = setInterval(() => {
      setBreathCount((prev) => prev + 1);
      breathCycle();
    }, 10000);
    
    return () => clearInterval(interval);
  }, [phase]);

  // Timer countdown
  useEffect(() => {
    if (phase !== 'breathing' || timer <= 0) return;
    
    const interval = setInterval(() => {
      setTimer((prev) => {
        if (prev <= 1) {
          setPhase('grounding');
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    
    return () => clearInterval(interval);
  }, [phase, timer]);

  const groundingTips = [
    { icon: Footprints, text: 'Take a short walk, even just around your room' },
    { icon: Droplets, text: 'Drink a glass of cold water' },
    { icon: Wind, text: 'Step outside for fresh air' },
  ];

  return (
    <motion.div 
      className="min-h-screen bg-background flex flex-col items-center justify-center p-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <div className="max-w-md w-full">
        {/* Back button */}
        <motion.button
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          onClick={onClose}
          className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors mb-8"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to home
        </motion.button>

        <AnimatePresence mode="wait">
          {/* Breathing Phase */}
          {phase === 'breathing' && (
            <motion.div
              key="breathing"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="text-center space-y-8"
            >
              <div>
                <h2 className="text-2xl font-semibold text-foreground mb-2">
                  Let's pause together
                </h2>
                <p className="text-muted-foreground">
                  Follow the breathing circle
                </p>
              </div>

              {/* Breathing circle */}
              <div className="relative flex items-center justify-center">
                <motion.div
                  className="w-48 h-48 rounded-full bg-gradient-to-br from-primary/30 to-[hsl(var(--sage)/.3)] flex items-center justify-center"
                  animate={{
                    scale: breathPhase === 'inhale' ? 1.2 : breathPhase === 'hold' ? 1.2 : 1,
                  }}
                  transition={{ duration: breathPhase === 'inhale' ? 4 : breathPhase === 'exhale' ? 4 : 0 }}
                >
                  <motion.div
                    className="w-40 h-40 rounded-full bg-primary/20 flex items-center justify-center"
                    animate={{
                      scale: breathPhase === 'inhale' ? 1.15 : breathPhase === 'hold' ? 1.15 : 0.95,
                    }}
                    transition={{ duration: breathPhase === 'inhale' ? 4 : breathPhase === 'exhale' ? 4 : 0 }}
                  >
                    <div className="w-32 h-32 rounded-full bg-card flex flex-col items-center justify-center shadow-lg">
                      <span className="text-lg font-medium text-primary capitalize">
                        {breathPhase}
                      </span>
                    </div>
                  </motion.div>
                </motion.div>
              </div>

              {/* Timer */}
              <div className="space-y-2">
                <div className="h-2 bg-muted rounded-full overflow-hidden">
                  <motion.div
                    className="h-full bg-primary rounded-full"
                    initial={{ width: '100%' }}
                    animate={{ width: `${(timer / 60) * 100}%` }}
                    transition={{ duration: 1, ease: 'linear' }}
                  />
                </div>
                <p className="text-sm text-muted-foreground">{timer} seconds remaining</p>
              </div>

              <Button 
                variant="ghost" 
                onClick={() => setPhase('grounding')}
                className="text-muted-foreground"
              >
                Skip to next step
              </Button>
            </motion.div>
          )}

          {/* Grounding Phase */}
          {phase === 'grounding' && (
            <motion.div
              key="grounding"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="space-y-8"
            >
              <div className="text-center">
                <h2 className="text-2xl font-semibold text-foreground mb-2">
                  Ground yourself
                </h2>
                <p className="text-muted-foreground">
                  Try one of these quick actions
                </p>
              </div>

              <div className="space-y-4">
                {groundingTips.map((tip, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.15 }}
                    className="glass-card p-5 flex items-center gap-4"
                  >
                    <div className="w-12 h-12 rounded-xl bg-[hsl(var(--sage))] flex items-center justify-center flex-shrink-0">
                      <tip.icon className="w-6 h-6 text-[hsl(var(--sage-foreground))]" />
                    </div>
                    <p className="text-foreground">{tip.text}</p>
                  </motion.div>
                ))}
              </div>

              <Button 
                variant="glow" 
                size="lg" 
                onClick={() => setPhase('reminder')}
                className="w-full"
              >
                I did something, continue
              </Button>
            </motion.div>
          )}

          {/* Reminder Phase */}
          {phase === 'reminder' && (
            <motion.div
              key="reminder"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="space-y-8"
            >
              <div className="text-center">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", duration: 0.6 }}
                  className="mx-auto w-20 h-20 rounded-2xl bg-primary/10 flex items-center justify-center mb-4"
                >
                  <Heart className="w-10 h-10 text-primary" />
                </motion.div>
                <h2 className="text-2xl font-semibold text-foreground mb-2">
                  Remember why you started
                </h2>
              </div>

              {/* User's intention */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="glass-card p-6"
              >
                <p className="text-sm text-muted-foreground mb-2">Your intention:</p>
                <p className="text-foreground leading-relaxed italic">
                  "{commitment.intention}"
                </p>
              </motion.div>

              {/* User's identity */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="bg-primary/5 rounded-2xl p-6 border border-primary/20"
              >
                <p className="text-foreground text-center">
                  You want to be someone who{' '}
                  <span className="font-semibold text-primary">{commitment.identity}</span>.
                </p>
              </motion.div>

              <Button 
                variant="glow" 
                size="lg" 
                onClick={() => setPhase('complete')}
                className="w-full"
              >
                I'm feeling better
              </Button>
            </motion.div>
          )}

          {/* Complete Phase */}
          {phase === 'complete' && (
            <motion.div
              key="complete"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="text-center space-y-8"
            >
              <motion.div
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ type: "spring", duration: 0.8 }}
                className="mx-auto w-24 h-24 rounded-3xl bg-gradient-to-br from-primary to-[hsl(var(--sage-foreground))] flex items-center justify-center"
              >
                <Heart className="w-12 h-12 text-primary-foreground" />
              </motion.div>

              <div>
                <h2 className="text-2xl font-semibold text-foreground mb-2">
                  Well done
                </h2>
                <p className="text-muted-foreground">
                  You just made it through a moment of difficulty. That's growth.
                </p>
              </div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="bg-[hsl(var(--sage)/.5)] rounded-2xl p-5"
              >
                <p className="text-sm text-[hsl(var(--sage-foreground))]">
                  Each time you pause and choose differently, you're rewiring your brain 
                  and building the person you want to become.
                </p>
              </motion.div>

              <Button 
                variant="glow" 
                size="lg" 
                onClick={onClose}
                className="w-full"
              >
                Return to Dashboard
              </Button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
