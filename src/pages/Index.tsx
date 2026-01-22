import { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { LandingPage } from '@/components/landing/LandingPage';
import { WelcomeScreen } from '@/components/onboarding/WelcomeScreen';
import { TransparencyScreen } from '@/components/onboarding/TransparencyScreen';
import { EducationScreen } from '@/components/onboarding/EducationScreen';
import { IntentionScreen } from '@/components/onboarding/IntentionScreen';
import { IdentityScreen } from '@/components/onboarding/IdentityScreen';
import { DurationScreen } from '@/components/onboarding/DurationScreen';
import { CooldownScreen } from '@/components/onboarding/CooldownScreen';
import { HomeDashboard } from '@/components/home/HomeDashboard';
import { UrgeSupport } from '@/components/home/UrgeSupport';
import { useModestyStore, type OnboardingStep } from '@/lib/store';

const Index = () => {
  const { 
    appState, 
    setAppState,
    onboardingStep, 
    setOnboardingStep,
    commitment,
    setIntention,
    setIdentity,
    setDuration,
    activateCommitment,
    reset
  } = useModestyStore();

  const [showUrgeSupport, setShowUrgeSupport] = useState(false);
  const [showLanding, setShowLanding] = useState(true);

  // Handle onboarding step transitions
  const handleOnboardingNext = (step: OnboardingStep) => {
    setOnboardingStep(step);
  };

  // If in urge support mode
  if (showUrgeSupport) {
    return <UrgeSupport onClose={() => setShowUrgeSupport(false)} />;
  }

  // If commitment is active, show home dashboard
  if (appState === 'active') {
    return <HomeDashboard onUrgeSupport={() => setShowUrgeSupport(true)} />;
  }

  // If in cooldown, show cooldown screen
  if (appState === 'cooldown') {
    return (
      <CooldownScreen
        onActivate={() => {
          setAppState('active');
        }}
        onCancel={reset}
        durationDays={commitment.durationDays}
      />
    );
  }

  // Show landing page first (idle state)
  if (appState === 'idle' && showLanding) {
    return (
      <AnimatePresence mode="wait">
        <LandingPage 
          key="landing"
          onJoin={() => {
            setShowLanding(false);
            setAppState('onboarding');
          }} 
        />
      </AnimatePresence>
    );
  }

  // Onboarding flow
  return (
    <AnimatePresence mode="wait">
      {onboardingStep === 'welcome' && (
        <WelcomeScreen 
          key="welcome"
          onContinue={() => handleOnboardingNext('transparency')} 
        />
      )}
      
      {onboardingStep === 'transparency' && (
        <TransparencyScreen
          key="transparency"
          onUnderstand={() => handleOnboardingNext('education')}
          onExit={() => {
            reset();
            setShowLanding(true);
          }}
        />
      )}
      
      {onboardingStep === 'education' && (
        <EducationScreen
          key="education"
          onContinue={() => handleOnboardingNext('intention')}
        />
      )}
      
      {onboardingStep === 'intention' && (
        <IntentionScreen
          key="intention"
          onContinue={(intention) => {
            setIntention(intention);
            handleOnboardingNext('identity');
          }}
        />
      )}
      
      {onboardingStep === 'identity' && (
        <IdentityScreen
          key="identity"
          onContinue={(identity) => {
            setIdentity(identity);
            handleOnboardingNext('duration');
          }}
        />
      )}
      
      {onboardingStep === 'duration' && (
        <DurationScreen
          key="duration"
          onContinue={(days) => {
            setDuration(days);
            activateCommitment();
          }}
        />
      )}
    </AnimatePresence>
  );
};

export default Index;
