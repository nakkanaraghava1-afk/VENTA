import { Hero } from '@/components/home/Hero';
import { Collections } from '@/components/home/Collections';
import { WhyVanta } from '@/components/home/WhyVanta';
import { BestSellers } from '@/components/home/BestSellers';
import { Reviews } from '@/components/home/Reviews';
import { About } from '@/components/home/About';
import { Contact } from '@/components/home/Contact';

export function Home() {
  return (
    <>
      <Hero />
      <Collections />
      <WhyVanta />
      <BestSellers />
      <Reviews />
      <About />
      <Contact />
    </>
  );
}
