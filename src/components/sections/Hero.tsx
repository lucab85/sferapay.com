import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import heroImage from "@/assets/hero-image.jpg";
import { trackButtonClick } from "@/lib/utils";

const Hero = () => {
  return (
    <section className="pt-24 pb-20 bg-gradient-subtle relative overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 opacity-10 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroImage})` }}
      />
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center max-w-4xl mx-auto animate-fade-in">
          <Badge className="mb-6 bg-accent-light/20 text-accent border-accent/20 hover:bg-accent-light/30">
            Stripe for CBDC Rails
          </Badge>
          
          <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-hero bg-clip-text text-transparent leading-tight">
            Bridging Digital Currencies for Global Payments
          </h1>
          
          <p className="text-xl md:text-2xl text-muted-foreground mb-8 leading-relaxed">
            Seamless cross-border payments via CBDC networks.<br />
            <span className="text-accent font-semibold">UAE ↔ ASEAN first, global second.</span>
          </p>
          
          <p className="text-lg text-muted-foreground mb-12 max-w-2xl mx-auto">
            Instant, cost-effective international settlements leveraging Central Bank Digital Currencies. 
            Transform $100k transfers from 2-3 days and $1,360 fees to seconds at fraction of the cost.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button size="lg" className="bg-gradient-hero text-white shadow-elegant hover:shadow-glow transition-all duration-300 px-8 py-6 text-lg" onClick={() => { trackButtonClick('Request Demo', 'Hero'); window.open('https://docs.google.com/presentation/d/e/2PACX-1vQiaHizSNHS-5TKHNPKCLtS031h_usphcxqmd2uaSOADfgc8WOkJ2naCNX_2t7sMV64AXcj-TsGus1v/pub?start=false&loop=false&delayms=3000&slide=id.p1', '_blank'); }}>
              Request Demo
            </Button>
            <Button variant="outline" size="lg" className="border-primary text-primary hover:bg-primary hover:text-primary-foreground px-8 py-6 text-lg" onClick={() => { trackButtonClick('View Pitch Deck', 'Hero'); window.open('https://docs.google.com/presentation/d/e/2PACX-1vQiaHizSNHS-5TKHNPKCLtS031h_usphcxqmd2uaSOADfgc8WOkJ2naCNX_2t7sMV64AXcj-TsGus1v/pub?start=false&loop=false&delayms=3000&slide=id.p1', '_blank'); }}>
              View Pitch Deck
            </Button>
          </div>
          
          <div className="mt-16 flex flex-wrap justify-center items-center gap-8 text-sm text-muted-foreground">
            <div className="flex items-center space-x-2">
              <div className="h-2 w-2 rounded-full bg-success"></div>
              <span>$40T Market Opportunity</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="h-2 w-2 rounded-full bg-accent"></div>
              <span>135 Countries Exploring CBDCs</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="h-2 w-2 rounded-full bg-warning"></div>
              <span>mBridge MVP Ready</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;