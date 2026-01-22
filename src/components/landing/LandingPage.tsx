import { motion } from 'framer-motion';
import { HeroSection } from './HeroSection';
import { WhyExistsSection } from './WhyExistsSection';
import { HiddenCostSection } from './HiddenCostSection';
import { WhyHardSection } from './WhyHardSection';
import { BenefitsSection } from './BenefitsSection';
import { AnonymousSection } from './AnonymousSection';
import { CommunitySection } from './CommunitySection';
import { WarningSection } from './WarningSection';
import { FinalCTASection } from './FinalCTASection';

interface LandingPageProps {
  onJoin: () => void;
}

export function LandingPage({ onJoin }: LandingPageProps) {
  return (
    <motion.div
      className="min-h-screen bg-background"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <HeroSection onJoin={onJoin} />
      <WhyExistsSection />
      <HiddenCostSection />
      <WhyHardSection />
      <BenefitsSection />
      <AnonymousSection />
      <CommunitySection />
      <WarningSection />
      <FinalCTASection onJoin={onJoin} />
      
      {/* Footer */}
      <footer className="py-8 px-6 border-t border-border/50">
        <p className="text-center text-sm text-muted-foreground">
          Modesty — Your commitment companion
        </p>
      </footer>
    </motion.div>
  );
}
