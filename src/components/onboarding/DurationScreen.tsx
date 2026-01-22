import { motion } from 'framer-motion';
import { useState } from 'react';
import { Calendar, ArrowRight, Info } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface DurationScreenProps {
  onContinue: (days: number) => void;
}

const durationOptions = [
  { days: 30, label: '30 Days', description: 'Start with a manageable goal' },
  { days: 90, label: '90 Days', description: 'Build lasting habits' },
  { days: 365, label: '1 Year', description: 'Full commitment to change' },
];

export function DurationScreen({ onContinue }: DurationScreenProps) {
  const [selectedDays, setSelectedDays] = useState<number | null>(null);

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
          className="mx-auto w-20 h-20 rounded-2xl bg-accent flex items-center justify-center"
        >
          <Calendar className="w-10 h-10 text-accent-foreground" />
        </motion.div>

        {/* Title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-center"
        >
          <h2 className="text-2xl font-semibold text-foreground mb-2">
            Choose your commitment
          </h2>
          <p className="text-muted-foreground">
            How long would you like to commit?
          </p>
        </motion.div>

        {/* Duration options */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="space-y-3"
        >
          {durationOptions.map((option, index) => (
            <motion.button
              key={option.days}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 + index * 0.1 }}
              onClick={() => setSelectedDays(option.days)}
              className={`w-full p-5 rounded-2xl border-2 transition-all text-left ${
                selectedDays === option.days
                  ? 'border-primary bg-primary/5 shadow-glow'
                  : 'border-border bg-card hover:border-primary/30 hover:bg-muted/50'
              }`}
            >
              <div className="flex items-center justify-between">
                <div>
                  <h3 className={`text-lg font-semibold ${
                    selectedDays === option.days ? 'text-primary' : 'text-foreground'
                  }`}>
                    {option.label}
                  </h3>
                  <p className="text-sm text-muted-foreground mt-1">
                    {option.description}
                  </p>
                </div>
                <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${
                  selectedDays === option.days
                    ? 'border-primary bg-primary'
                    : 'border-muted-foreground/30'
                }`}>
                  {selectedDays === option.days && (
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className="w-2 h-2 rounded-full bg-primary-foreground"
                    />
                  )}
                </div>
              </div>
            </motion.button>
          ))}
        </motion.div>

        {/* Info note */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="flex items-start gap-3 bg-calm-blue/50 rounded-xl p-4"
        >
          <Info className="w-5 h-5 text-calm-blue-foreground flex-shrink-0 mt-0.5" />
          <p className="text-sm text-calm-blue-foreground">
            You can extend this later, but not shorten it. Choose what feels right for you.
          </p>
        </motion.div>

        {/* CTA Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1 }}
        >
          <Button 
            variant="glow" 
            size="lg" 
            onClick={() => selectedDays && onContinue(selectedDays)}
            disabled={!selectedDays}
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
