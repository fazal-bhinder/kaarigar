'use client';

import IntroSequence from '@/components/sections/IntroSequence';
import CarpetRevealList from '@/components/sections/CarpetRevealList';
import CarpetGrid from '@/components/sections/CarpetGrid';
import HowItsMade from '@/components/sections/HowItsMade';
import HeritageNumbers from '@/components/sections/HeritageNumbers';
import CustomOrderTeaser from '@/components/sections/CustomOrderTeaser';
import Footer from '@/components/sections/Footer';

export default function HomePage() {
  return (
    <>
      <IntroSequence />
      <main>
        <CarpetRevealList />
        <CarpetGrid />
        <HowItsMade />
        <HeritageNumbers />
        <CustomOrderTeaser />
        <Footer />
      </main>
    </>
  );
}
