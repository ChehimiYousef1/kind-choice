import { motion } from 'framer-motion';
import { useState } from 'react';
import { User, ArrowRight, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface IdentityScreenProps {
  onContinue: (identity: string) => void;
}

const suggestions = [
  'has better focus',
  'respects my time',
  'controls my habits',
  'lives with intention',
  'is present and calm',
];

export function IdentityScreen({ onContinue }: IdentityScreenProps) {
  const [identity, setIdentity] = useState('');
  const [showCustom, setShowCustom] = useState(false);
  const isValid = identity.trim().length >= 5;

  const handleSuggestionClick = (suggestion: string) => {
    setIdentity(suggestion);
    setShowCustom(false);
  };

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
          className="mx-auto w-20 h-20 rounded-2xl bg-sage flex items-center justify-center"
        >
          <User className="w-10 h-10 text-sage-foreground" />
        </motion.div>

        {/* Title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-center"
        >
          <h2 className="text-2xl font-semibold text-foreground mb-2">
            Your identity reminder
          </h2>
          <p className="text-muted-foreground">
            Who do you want to become?
          </p>
        </motion.div>

        {/* Identity prompt */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="glass-card p-6 space-y-4"
        >
          <div className="text-center">
            <p className="text-lg text-foreground mb-4">
              "I want to be someone who..."
            </p>
          </div>

          {/* Suggestion chips */}
          <div className="flex flex-wrap gap-2 justify-center">
            {suggestions.map((suggestion, index) => (
              <motion.button
                key={suggestion}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.5 + index * 0.1 }}
                onClick={() => handleSuggestionClick(suggestion)}
                className={`px-4 py-2 rounded-xl text-sm transition-all ${
                  identity === suggestion
                    ? 'bg-primary text-primary-foreground shadow-glow'
                    : 'bg-secondary text-secondary-foreground hover:bg-secondary/80'
                }`}
              >
                {suggestion}
              </motion.button>
            ))}
          </div>

          {/* Custom input toggle */}
          <div className="pt-4 border-t border-border/50">
            <button
              onClick={() => setShowCustom(!showCustom)}
              className="w-full flex items-center justify-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              <Sparkles className="w-4 h-4" />
              Write your own
            </button>
            
            {showCustom && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                className="mt-4"
              >
                <input
                  type="text"
                  value={identity}
                  onChange={(e) => setIdentity(e.target.value)}
                  placeholder="has better focus..."
                  className="w-full p-4 bg-muted rounded-xl text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                />
              </motion.div>
            )}
          </div>
        </motion.div>

        {/* Preview */}
        {identity && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-primary/5 rounded-xl p-4 border border-primary/20"
          >
            <p className="text-center text-foreground">
              "I want to be someone who <span className="font-semibold text-primary">{identity}</span>."
            </p>
          </motion.div>
        )}

        {/* CTA Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          <Button 
            variant="glow" 
            size="lg" 
            onClick={() => onContinue(identity)}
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
