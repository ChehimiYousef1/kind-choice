import { motion } from 'framer-motion';
import { useState } from 'react';
import { Brain, Zap, Clock, ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface EducationScreenProps {
  onContinue: () => void;
}

const educationCards = [
  {
    icon: Brain,
    title: 'Why habits are hard to break',
    description: 'Your brain seeks quick dopamine when stressed or bored. This is a natural response, not a character flaw.',
    color: 'bg-calm-blue',
    iconColor: 'text-calm-blue-foreground',
  },
  {
    icon: Zap,
    title: 'Why impulse beats motivation',
    description: 'Most relapses happen without planning. In moments of weakness, willpower alone often isn\'t enough.',
    color: 'bg-accent',
    iconColor: 'text-accent-foreground',
  },
  {
    icon: Clock,
    title: 'Why delay works',
    description: 'Time and reminders help your rational mind return. Even a few minutes can change a decision.',
    color: 'bg-sage',
    iconColor: 'text-sage-foreground',
  },
];

export function EducationScreen({ onContinue }: EducationScreenProps) {
  const [currentCard, setCurrentCard] = useState(0);

  const nextCard = () => {
    if (currentCard < educationCards.length - 1) {
      setCurrentCard(currentCard + 1);
    }
  };

  const prevCard = () => {
    if (currentCard > 0) {
      setCurrentCard(currentCard - 1);
    }
  };

  const isLastCard = currentCard === educationCards.length - 1;

  return (
    <motion.div 
      className="min-h-screen flex flex-col items-center justify-center p-6 bg-background"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <div className="max-w-md w-full space-y-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center"
        >
          <h2 className="text-2xl font-semibold text-foreground mb-2">
            Understanding the science
          </h2>
          <p className="text-muted-foreground">
            {currentCard + 1} of {educationCards.length}
          </p>
        </motion.div>

        {/* Card carousel */}
        <div className="relative h-80">
          {educationCards.map((card, index) => (
            <motion.div
              key={index}
              initial={false}
              animate={{
                opacity: index === currentCard ? 1 : 0,
                x: index === currentCard ? 0 : index < currentCard ? -100 : 100,
                scale: index === currentCard ? 1 : 0.9,
              }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              className={`absolute inset-0 ${index === currentCard ? 'z-10' : 'z-0 pointer-events-none'}`}
            >
              <div className="glass-card h-full p-8 flex flex-col items-center justify-center text-center space-y-6">
                <div className={`w-20 h-20 rounded-2xl ${card.color} flex items-center justify-center`}>
                  <card.icon className={`w-10 h-10 ${card.iconColor}`} />
                </div>
                
                <h3 className="text-xl font-semibold text-foreground">
                  {card.title}
                </h3>
                
                <p className="text-muted-foreground leading-relaxed">
                  {card.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Progress dots */}
        <div className="flex justify-center gap-2">
          {educationCards.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentCard(index)}
              className={`w-2 h-2 rounded-full transition-all duration-300 ${
                index === currentCard 
                  ? 'bg-primary w-6' 
                  : 'bg-muted-foreground/30 hover:bg-muted-foreground/50'
              }`}
            />
          ))}
        </div>

        {/* Navigation buttons */}
        <div className="flex gap-3">
          <Button
            variant="outline"
            size="lg"
            onClick={prevCard}
            disabled={currentCard === 0}
            className="flex-1"
          >
            <ChevronLeft className="w-4 h-4 mr-1" />
            Back
          </Button>
          
          {isLastCard ? (
            <Button 
              variant="glow" 
              size="lg" 
              onClick={onContinue}
              className="flex-1"
            >
              Continue
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          ) : (
            <Button 
              variant="default" 
              size="lg" 
              onClick={nextCard}
              className="flex-1"
            >
              Next
              <ChevronRight className="w-4 h-4 ml-1" />
            </Button>
          )}
        </div>
      </div>
    </motion.div>
  );
}
