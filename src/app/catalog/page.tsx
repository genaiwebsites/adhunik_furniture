import { Navigation } from '@/components/Navigation';
import { Footer } from '@/components/Footer';

export const metadata = {
  title: 'Catalog | Adhunik Furniture',
  description: 'Explore the full catalog of premium plastic moulded furniture by Adhunik.',
};

export default function CatalogPage() {
  // Pages 3 to 37 contain the products (41 is back cover, 1 is front cover, 2 is about us, 38-40 are trips)
  // Wait, let's include all product pages and maybe front cover. Let's just do 1 to 37.
  const catalogPages = Array.from({ length: 37 }, (_, i) => i + 1);

  return (
    <main className="bg-ivory selection:bg-ind-green selection:text-ivory text-graphite min-h-screen flex flex-col">
      <Navigation />
      
      <section className="flex-1 pt-32 pb-24 md:pt-40 md:pb-32 bg-graphite relative overflow-hidden">
        {/* Subtle glow background */}
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-ind-green/10 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/3 pointer-events-none z-0"></div>
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-bronze/10 rounded-full blur-[100px] translate-y-1/3 -translate-x-1/4 pointer-events-none z-0"></div>

        <div className="max-w-[1600px] mx-auto px-4 md:px-8 relative z-10">
          <div className="text-center mb-16 md:mb-20">
            <span className="font-body text-xs font-medium uppercase tracking-[0.2em] text-bronze inline-block mb-4">Digital Lookbook</span>
            <h1 className="font-display text-4xl md:text-5xl lg:text-7xl font-semibold leading-[1] tracking-tight text-white mb-6">
              Our Complete Collection
            </h1>
            <p className="font-body text-lg text-[rgba(255,255,255,0.7)] max-w-2xl mx-auto">
              Explore our comprehensive range of over 30 premium plastic moulded furniture collections, designed for every space.
            </p>
          </div>

          <div className="flex flex-col gap-12 md:gap-24 items-center">
            {catalogPages.map((pageNum) => (
              <div key={pageNum} className="w-full max-w-5xl shadow-2xl shadow-black/50 rounded-lg overflow-hidden border border-white/10 group bg-white/5 relative">
                {/* Loader placeholder */}
                <div className="absolute inset-0 flex items-center justify-center -z-10">
                  <div className="w-8 h-8 border-2 border-ind-green/30 border-t-ind-green rounded-full animate-spin"></div>
                </div>
                <img 
                  src={`/images/catalog/page-${pageNum}.jpg`} 
                  alt={`Catalog Page ${pageNum}`} 
                  className="w-full h-auto block object-cover relative z-10"
                  loading="lazy"
                />
              </div>
            ))}
          </div>
        </div>
      </section>
      
      <Footer />
    </main>
  );
}
