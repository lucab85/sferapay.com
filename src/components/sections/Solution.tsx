import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowRight, Shield, Zap, Globe, CheckCircle } from "lucide-react";
import { trackButtonClick } from "@/lib/utils";

const Solution = () => {
  const features = [
    {
      icon: <Zap className="h-6 w-6" />,
      title: "API & Dashboard",
      description: "Simple APIs handle FX conversion, PvP settlement, and ISO 20022 messaging between digital currencies"
    },
    {
      icon: <Shield className="h-6 w-6" />,
      title: "Compliance Built-in",
      description: "KYC/AML checks, sanction screening, and audit logs integrated by design"
    },
    {
      icon: <Globe className="h-6 w-6" />,
      title: "Atomic Settlement",
      description: "Bank A tokenizes to CBDC → SferaPay routes with FX swap → Bank B redeems in seconds"
    }
  ];

  return (
    <section id="solution" className="py-20 bg-gradient-subtle">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Badge className="mb-4 bg-accent/10 text-accent border-accent/20">
            SferaPay Platform
          </Badge>
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-primary">
            "Stripe for CBDC Rails"
          </h2>
          <p className="text-xl text-muted-foreground">
            A cross-border payments gateway for banks and fintechs to plug into 
            multi-CBDC networks with enterprise-grade compliance and security.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center mb-16">
          <div className="space-y-8">
            <div className="space-y-6">
              {features.map((feature, index) => (
                <div key={index} className="flex items-start space-x-4 animate-slide-up" style={{ animationDelay: `${index * 0.2}s` }}>
                  <div className="flex-shrink-0 h-12 w-12 bg-accent/10 rounded-lg flex items-center justify-center text-accent">
                    {feature.icon}
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-foreground mb-2">
                      {feature.title}
                    </h3>
                    <p className="text-muted-foreground">
                      {feature.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
            
            <Button className="bg-gradient-accent text-white hover:shadow-glow transition-all duration-300" size="lg" onClick={() => { trackButtonClick('View Technical Architecture', 'Solution'); window.open('https://docs.google.com/presentation/d/e/2PACX-1vQiaHizSNHS-5TKHNPKCLtS031h_usphcxqmd2uaSOADfgc8WOkJ2naCNX_2t7sMV64AXcj-TsGus1v/pub?start=false&loop=false&delayms=3000&slide=id.p1', '_blank'); }}>
              View Technical Architecture
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>

          <Card className="border-0 shadow-elegant bg-card/50 backdrop-blur-sm">
            <CardHeader className="pb-4">
              <CardTitle className="text-center text-xl text-primary">How It Works</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <div className="flex-shrink-0 w-8 h-8 bg-accent rounded-full flex items-center justify-center text-white font-bold text-sm">
                    1
                  </div>
                  <div>
                    <div className="font-medium text-foreground">Tokenization</div>
                    <div className="text-sm text-muted-foreground">Bank A converts funds to CBDC (e.g. digital AED)</div>
                  </div>
                </div>

                <div className="flex items-center justify-center">
                  <ArrowRight className="h-6 w-6 text-accent" />
                </div>

                <div className="flex items-center space-x-3">
                  <div className="flex-shrink-0 w-8 h-8 bg-accent rounded-full flex items-center justify-center text-white font-bold text-sm">
                    2
                  </div>
                  <div>
                    <div className="font-medium text-foreground">SferaPay Routing</div>
                    <div className="text-sm text-muted-foreground">Atomic FX swap with full transparency and compliance</div>
                  </div>
                </div>

                <div className="flex items-center justify-center">
                  <ArrowRight className="h-6 w-6 text-accent" />
                </div>

                <div className="flex items-center space-x-3">
                  <div className="flex-shrink-0 w-8 h-8 bg-success rounded-full flex items-center justify-center text-white font-bold text-sm">
                    3
                  </div>
                  <div>
                    <div className="font-medium text-foreground">Settlement</div>
                    <div className="text-sm text-muted-foreground">Bank B receives target CBDC (e.g. digital HKD) in seconds</div>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-border/50">
                <div className="flex items-center justify-center space-x-6 text-sm">
                  <div className="flex items-center space-x-2 text-success">
                    <CheckCircle className="h-4 w-4" />
                    <span>Seconds not days</span>
                  </div>
                  <div className="flex items-center space-x-2 text-success">
                    <CheckCircle className="h-4 w-4" />
                    <span>24/7 availability</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Solution;