import React from 'react';
import { AboutHeader } from '../components/about/AboutHeader';
import { AboutBio } from '../components/about/AboutBio';
import { EducationTimeline } from '../components/about/EducationTimeline';
import { SpecializedCapabilities } from '../components/about/SpecializedCapabilities';
import { ClosingCta } from '../components/home/ClosingCta';

export const AboutPage = () => {
  return (
    <div className="about-page">
      <AboutHeader />
      <AboutBio />
      <EducationTimeline />
      <SpecializedCapabilities />
      <ClosingCta />
    </div>
  );
};
