import Hero from '@/components/sections/Hero';
import Mission from '@/components/sections/Mission';
import Products from '@/components/sections/Products';
import ExtractionLab from '@/components/sections/ExtractionLab';
import MaillardScience from '@/components/sections/MaillardScience';
import Scene from '@/components/canvas/Scene';

import WhyNotErythritol from '@/components/sections/WhyNotErythritol';
import Applications from '@/components/sections/Applications';
import Certifications from '@/components/sections/Certifications';
import Pipeline from '@/components/sections/Pipeline';
import ImpactStats from '@/components/sections/ImpactStats';
import CTA from '@/components/sections/CTA';

export default function Home() {
  return (
    <main>
      <Scene />
      <Hero />
      <Mission />
      <Products />
      <ExtractionLab />
      <MaillardScience />
      <WhyNotErythritol />
      <Applications />
      <Certifications />
      <Pipeline />
      <ImpactStats />
      <CTA />
    </main>
  );
}
