import React from 'react';
import { ServicesHeader } from '../components/services/ServicesHeader';
import { ServiceCardsGrid } from '../components/services/ServiceCardsGrid';
import { HowIWorkProcess } from '../components/services/HowIWorkProcess';
import { ClosingCta } from '../components/home/ClosingCta';

export const ServicesPage = () => {
  return (
    <div className="services-page">
      <ServicesHeader />
      <ServiceCardsGrid />
      <HowIWorkProcess />
      <ClosingCta />
    </div>
  );
};
