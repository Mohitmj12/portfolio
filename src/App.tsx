import React, { useState } from 'react';
import { ThemeProvider } from './components/ThemeProvider';
import { Navigation } from './components/Navigation';

import { HeroSection } from './components/HeroSection';
import { AboutMeSection } from './components/AboutMeSection';
// Temporarily commenting out components to identify the problematic one
import { SimpleAnimatedConnectionFlow } from './components/SimpleAnimatedConnectionFlow';
import { InteractiveProjectShowcase } from './components/InteractiveProjectShowcase';
import { CertificationsGrid } from './components/CertificationsGrid';
import { EducationExperienceWithContextualImages } from './components/EducationExperienceWithContextualImages';
import { AnimeCharactersSection } from './components/AnimeCharactersSection';

import { SimpleTerminalSection } from './components/SimpleTerminalSection';
import { DynamicFooter } from './components/DynamicFooter';
import { ContentManager } from './components/ContentManager';
import { Toaster } from './components/ui/sonner';

export default function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <ThemeProvider>
      <div className="min-h-screen w-full bg-background text-foreground relative">
        {/* Hide navigation when modal is open */}
        {!isModalOpen && <Navigation />}

        <main className="w-full">
          <HeroSection onModalStateChange={setIsModalOpen} />
          <AboutMeSection />
          {/* Temporarily commented out to isolate issues */}
          <SimpleAnimatedConnectionFlow />
          <InteractiveProjectShowcase />
          <SimpleTerminalSection />
          <CertificationsGrid />
          <EducationExperienceWithContextualImages />
          <AnimeCharactersSection />
        </main>
        <DynamicFooter />
        <ContentManager />
        <Toaster />
      </div>
    </ThemeProvider>
  );
}