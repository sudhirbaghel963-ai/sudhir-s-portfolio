import React from 'react';
import { HeroSection } from '../components/home/HeroSection';
import { StatsBar } from '../components/home/StatsBar';
import { AboutPreview } from '../components/home/AboutPreview';
import { TechStack } from '../components/home/TechStack';
import { FeaturedProjects } from '../components/home/FeaturedProjects';
import { ClosingCta } from '../components/home/ClosingCta';

export const HomePage = () => {
  return (
    <div className="home-page">
      <HeroSection />
      <StatsBar />
      <AboutPreview />
      <TechStack />
      <FeaturedProjects />
      <ClosingCta />
    </div>
  );
};
