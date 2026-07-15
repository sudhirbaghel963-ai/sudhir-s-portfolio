import React from 'react';
import { ContactHeader } from '../components/contact/ContactHeader';
import { ContactSplitSection } from '../components/contact/ContactSplitSection';

export const ContactPage = () => {
  return (
    <div className="contact-page">
      <ContactHeader />
      <ContactSplitSection />
    </div>
  );
};
