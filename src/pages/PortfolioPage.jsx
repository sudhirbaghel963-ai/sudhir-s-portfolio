import React from 'react';
import { PortfolioHeader } from '../components/portfolio/PortfolioHeader';
import { PortfolioGrid } from '../components/portfolio/PortfolioGrid';
import { ClosingCta } from '../components/home/ClosingCta';

export const PortfolioPage = () => {
  return (
    <div className="portfolio-page">
      <PortfolioHeader />
      <PortfolioGrid />
      <ClosingCta />
    </div>
  );
};
