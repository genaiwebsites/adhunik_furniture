import { Navigation } from '@/components/Navigation';
import { Footer } from '@/components/Footer';
import { Mail, Phone, MapPin, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';

export default function ContactPage() {
  return (
    <main className="bg-ivory selection:bg-ind-green selection:text-ivory text-graphite min-h-screen flex flex-col">
      <Navigation />
      
      <section className="flex-1 pt-32 pb-24 md:pt-40 md:pb-32 bg-ivory relative overflow-hidden">
        {/* Subtle mesh background for contact page */}
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-ind-green/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3 pointer-events-none z-0"></div>
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-bronze/5 rounded-full blur-3xl translate-y-1/3 -translate-x-1/4 pointer-events-none z-0"></div>

        <div className="max-w-[1400px] mx-auto px-6 md:px-8 lg:px-12 relative z-10">
          <div className="grid lg:grid-cols-[1.5fr_1fr] gap-16 lg:gap-20 items-start">
            
            {/* Left: Contact Info */}
            <div className="max-w-xl">
              <span className="font-body text-xs font-medium uppercase tracking-[0.2em] text-ind-green inline-block mb-6">Contact Us</span>
              <h1 className="font-display text-5xl md:text-6xl lg:text-[72px] font-semibold leading-[0.95] tracking-tight text-graphite mb-8">
                Let's discuss your requirements.
              </h1>
              <p className="font-body text-lg text-slate leading-relaxed mb-12">
                Whether you're a distributor, institutional buyer, or procurement team — we're equipped to handle orders at any scale. Reach out and our team will respond within 24 hours.
              </p>

              <div className="space-y-8">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-white shadow-sm flex items-center justify-center text-ind-green shrink-0">
                    <Mail size={20} strokeWidth={1.5} />
                  </div>
                  <div>
                    <h3 className="font-display text-sm font-semibold text-graphite mb-1 uppercase tracking-wider">Email</h3>
                    <a href="https://www.adhunikfurniture.com" target="_blank" rel="noopener noreferrer" className="font-body text-lg text-slate hover:text-ind-green transition-colors">www.adhunikfurniture.com</a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-white shadow-sm flex items-center justify-center text-ind-green shrink-0">
                    <Phone size={20} strokeWidth={1.5} />
                  </div>
                  <div>
                    <h3 className="font-display text-sm font-semibold text-graphite mb-1 uppercase tracking-wider">Phone</h3>
                    <a href="tel:+917779996235" className="font-body text-lg text-slate hover:text-ind-green transition-colors">7779996235</a>
                    <span className="text-slate mx-2">|</span>
                    <a href="tel:+918599999777" className="font-body text-lg text-slate hover:text-ind-green transition-colors">8599999777</a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-white shadow-sm flex items-center justify-center text-ind-green shrink-0">
                    <MapPin size={20} strokeWidth={1.5} />
                  </div>
                  <div>
                    <h3 className="font-display text-sm font-semibold text-graphite mb-1 uppercase tracking-wider">Headquarters</h3>
                    <p className="font-body text-lg text-slate">Reino Infra Developers, Gadi Srirampur,<br/>Mohanpur, Giridih - 815301</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-white shadow-sm flex items-center justify-center text-ind-green shrink-0">
                    <Clock size={20} strokeWidth={1.5} />
                  </div>
                  <div>
                    <h3 className="font-display text-sm font-semibold text-graphite mb-1 uppercase tracking-wider">Business Hours</h3>
                    <p className="font-body text-lg text-slate">Monday - Friday: 9:00 AM - 6:00 PM<br/>Saturday: 10:00 AM - 2:00 PM</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Form */}
            <div className="bg-white rounded-3xl p-8 md:p-10 shadow-[0_20px_40px_rgba(0,0,0,0.03)] border border-bdr relative w-full lg:max-w-md ml-auto">
              <div className="absolute inset-0 bg-noise opacity-[0.02] pointer-events-none rounded-3xl mix-blend-overlay"></div>
              <h3 className="font-display text-2xl font-semibold text-graphite mb-8 relative z-10">Send us a message</h3>
              
              <form className="space-y-6 relative z-10">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="firstName" className="text-graphite">First Name</Label>
                    <Input id="firstName" placeholder="John" className="bg-[#F9F8F5] border-transparent rounded-xl" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="lastName" className="text-graphite">Last Name</Label>
                    <Input id="lastName" placeholder="Doe" className="bg-[#F9F8F5] border-transparent rounded-xl" />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email" className="text-graphite">Email Address</Label>
                  <Input id="email" type="email" placeholder="john@company.com" className="bg-[#F9F8F5] border-transparent rounded-xl" />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="company" className="text-graphite">Company Name</Label>
                  <Input id="company" placeholder="Acme Corp" className="bg-[#F9F8F5] border-transparent rounded-xl" />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="message" className="text-graphite">Message</Label>
                  <Textarea id="message" rows={4} className="bg-[#F9F8F5] border-transparent rounded-xl resize-none" placeholder="Tell us about your requirements..."></Textarea>
                </div>

                <Button type="button" className="w-full rounded-xl py-6 text-sm">
                  Send Message
                </Button>
              </form>
            </div>

          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
