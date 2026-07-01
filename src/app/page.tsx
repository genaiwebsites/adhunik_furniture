import { Navigation } from '@/components/Navigation';
import { Hero } from '@/components/Hero';
import { Manufacturing } from '@/components/Manufacturing';
import { ProcessTrack } from '@/components/ProcessTrack';
import { Products } from '@/components/Products';
import { Infrastructure } from '@/components/Infrastructure';
import { Industries } from '@/components/Industries';
import { WhyAdhunik } from '@/components/WhyAdhunik';
import { DealerNetwork } from '@/components/DealerNetwork';
import { Testimonials } from '@/components/Testimonials';
import { Sustainability } from '@/components/Sustainability';
import { Footer } from '@/components/Footer';
import { ByTheNumbers } from '@/components/ByTheNumbers';

export default function Home() {
  return (
    <main className="bg-ivory selection:bg-ind-green selection:text-ivory text-graphite">
      <Navigation />
      
      <Hero />

      <section className="py-24 md:py-32 lg:py-40 bg-[#F0F4F2]">
        <div className="max-w-[1400px] mx-auto px-6 md:px-8 lg:px-12">
          <div className="max-w-4xl mx-auto text-center">
            <div className="divider-line mb-16 md:mb-20 h-px bg-bdr origin-left"></div>
            <p className="font-display text-2xl md:text-3xl lg:text-[38px] font-semibold leading-[1.3] tracking-tight text-graphite split-reveal">
              Adhunik Furniture operates one of India's advanced plastic furniture manufacturing facilities. Every product is designed in-house, moulded with precision, and built to perform through years of daily use.
            </p>
            <div className="divider-line mt-16 md:mt-20 h-px bg-bdr origin-left"></div>
          </div>
        </div>
      </section>

      <Manufacturing />
      <ProcessTrack />
      <Products />
      <Infrastructure />
      
      <ByTheNumbers />

      <Industries />
      <WhyAdhunik />
      <DealerNetwork />
      <Testimonials />
      <Sustainability />
      <Footer />
    </main>
  );
}
