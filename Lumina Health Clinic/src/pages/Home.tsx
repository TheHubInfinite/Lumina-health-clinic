import React from 'react';
import { Hero } from './Home/sections/Hero';
import { ServiceOverview } from './Home/sections/ServiceOverview';
import { AboutPreview } from './Home/sections/AboutPreview';
import { AppointmentForm } from './Home/sections/AppointmentForm';
import { ContactCTA } from './Home/sections/ContactCTA';

export const Home = () => {
  return (
    <>
      <Hero />
      <ServiceOverview />
      <AboutPreview />
      <AppointmentForm />
      <ContactCTA />
    </>
  );
};
