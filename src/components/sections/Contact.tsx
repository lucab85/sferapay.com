import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Mail, FileText, Calendar, ArrowRight, Rocket } from "lucide-react";
import { trackButtonClick } from "@/lib/utils";

const Contact = () => {
  return (
    <section id="contact" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Badge className="mb-4 bg-accent/10 text-accent border-accent/20">
            The Investment Opportunity
          </Badge>
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-primary">
            Join the Payment Revolution
          </h2>
          <p className="text-xl text-muted-foreground">
            SferaPay is at the forefront of a paradigm shift in payments. 
            We have a unique first-mover advantage aligning with central banks' CBDC rollouts.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 max-w-5xl mx-auto mb-16">
          <Card className="border-0 shadow-elegant bg-gradient-hero text-white overflow-hidden">
            <CardContent className="p-8 relative">
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-16 translate-x-16"></div>
              <div className="relative z-10">
                <Rocket className="h-12 w-12 mb-6 text-white/90" />
                
                <h3 className="text-2xl font-bold mb-4">
                  For Investors
                </h3>
                
                <p className="text-white/90 mb-6 leading-relaxed">
                  Seeking strategic investors to accelerate product development and bank integrations. 
                  Capture value as trillions in transactions move to new digital rails.
                </p>
                
                <div className="space-y-3 mb-8">
                  <div className="flex items-center space-x-3 text-white/90">
                    <div className="w-2 h-2 bg-white/70 rounded-full"></div>
                    <span className="text-sm">Clear path to monetization through B2B SaaS</span>
                  </div>
                  <div className="flex items-center space-x-3 text-white/90">
                    <div className="w-2 h-2 bg-white/70 rounded-full"></div>
                    <span className="text-sm">Rare blend of deep tech and financial expertise</span>
                  </div>
                  <div className="flex items-center space-x-3 text-white/90">
                    <div className="w-2 h-2 bg-white/70 rounded-full"></div>
                    <span className="text-sm">Building infrastructure for $290T+ payment flows</span>
                  </div>
                </div>
                
                <Button 
                  variant="secondary" 
                  className="w-full bg-white text-primary hover:bg-white/90"
                  size="lg"
                  onClick={() => { trackButtonClick('Request Investor Deck', 'Contact'); window.open('https://docs.google.com/presentation/d/e/2PACX-1vQiaHizSNHS-5TKHNPKCLtS031h_usphcxqmd2uaSOADfgc8WOkJ2naCNX_2t7sMV64AXcj-TsGus1v/pub?start=false&loop=false&delayms=3000&slide=id.p1', '_blank'); }}
                >
                  Request Investor Deck
                  <FileText className="ml-2 h-4 w-4" />
                </Button>
              </div>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-elegant">
            <CardContent className="p-8">
              <Mail className="h-12 w-12 mb-6 text-accent" />
              
              <h3 className="text-2xl font-bold mb-4 text-primary">
                For Banks & Fintechs
              </h3>
              
              <p className="text-muted-foreground mb-6 leading-relaxed">
                Ready to transform your cross-border payments? Join our pilot program 
                and be among the first to leverage CBDC rails for instant settlements.
              </p>
              
              <div className="space-y-3 mb-8">
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-accent rounded-full"></div>
                  <span className="text-sm text-muted-foreground">90-day pilot with measurable ROI</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-success rounded-full"></div>
                  <span className="text-sm text-muted-foreground">50%+ cost savings per transaction</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-warning rounded-full"></div>
                  <span className="text-sm text-muted-foreground">Seconds settlement vs. days</span>
                </div>
              </div>
              
              <div className="space-y-3">
                <Button 
                  className="w-full bg-accent hover:bg-accent/90" 
                  size="lg"
                  onClick={() => { trackButtonClick('Schedule Demo', 'Contact'); window.open('https://docs.google.com/presentation/d/e/2PACX-1vQiaHizSNHS-5TKHNPKCLtS031h_usphcxqmd2uaSOADfgc8WOkJ2naCNX_2t7sMV64AXcj-TsGus1v/pub?start=false&loop=false&delayms=3000&slide=id.p1', '_blank'); }}
                >
                  Schedule Demo
                  <Calendar className="ml-2 h-4 w-4" />
                </Button>
                
                <Button 
                  variant="outline" 
                  className="w-full border-primary text-primary hover:bg-primary hover:text-primary-foreground"
                  size="lg"
                  onClick={() => { trackButtonClick('Download Technical Overview', 'Contact'); window.open('https://docs.google.com/presentation/d/e/2PACX-1vQiaHizSNHS-5TKHNPKCLtS031h_usphcxqmd2uaSOADfgc8WOkJ2naCNX_2t7sMV64AXcj-TsGus1v/pub?start=false&loop=false&delayms=3000&slide=id.p1', '_blank'); }}
                >
                  Download Technical Overview
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="text-center max-w-2xl mx-auto">
          <div className="bg-gradient-subtle rounded-2xl p-8 border border-border/50">
            <h3 className="text-xl font-semibold text-primary mb-4">
              Ready to Transform Global Payments?
            </h3>
            <p className="text-muted-foreground mb-6">
              Contact our team to learn how SferaPay can revolutionize your cross-border payment infrastructure.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Button variant="outline" size="lg">
                info@sferapay.com
              </Button>
              <Button variant="outline" size="lg">
                +31 612255399
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;