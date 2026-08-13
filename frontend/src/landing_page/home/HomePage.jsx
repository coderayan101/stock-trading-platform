import React from 'react';
import Hero from './Hero';
import Stats from './Stats';
import Navbar from '../Navbar';
import Footer from '../Footer';
import Kite from './Kite';
import Pricing from './Pricing';
import Education from './Education';
import OpenAccount from '../OpenAccount';

const HomePage = () => {
  return (
    <>
        <Hero />
        <Stats />
        <Kite />
        <Pricing />
        <Education />
        <OpenAccount />
    </>
  )
}

export default HomePage;