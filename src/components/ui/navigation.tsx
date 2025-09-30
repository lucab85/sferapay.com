import { Button } from "@/components/ui/button";
import { cn, trackButtonClick } from "@/lib/utils";

const Navigation = () => {
  return (
    <nav className="fixed top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between">
        <div className="flex items-center space-x-2">
          <div className="flex items-center space-x-2">
            <div className="h-8 w-8 rounded bg-gradient-hero"></div>
            <span className="text-xl font-bold text-primary">SferaPay</span>
          </div>
        </div>
        
        <div className="hidden md:flex items-center space-x-8">
          <a href="#solution" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">
            Solution
          </a>
          <a href="#market" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">
            Market
          </a>
          <a href="#team" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">
            Team
          </a>
          <a href="#contact" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">
            Contact
          </a>
        </div>
        
  <Button variant="default" className="bg-accent hover:bg-accent/90 text-accent-foreground" onClick={() => { trackButtonClick('Request Demo', 'Navigation'); window.open('https://docs.google.com/presentation/d/e/2PACX-1vQiaHizSNHS-5TKHNPKCLtS031h_usphcxqmd2uaSOADfgc8WOkJ2naCNX_2t7sMV64AXcj-TsGus1v/pub?start=false&loop=false&delayms=3000&slide=id.p1', '_blank'); }}>
          Request Demo
        </Button>
      </div>
    </nav>
  );
};

export default Navigation;