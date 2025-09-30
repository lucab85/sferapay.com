import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { AlertCircle, Clock, Network, Zap } from "lucide-react";

const Problem = () => {
  const problems = [
    {
      icon: <Clock className="h-8 w-8 text-destructive" />,
      title: "Slow & Costly",
      stat: "$445-$1,360",
      description: "Cross-border B2B payments take days and hefty fees via correspondent banks. A $100k transfer can incur massive fees and 2-3 day settlements.",
      impact: "2-3 days settlement"
    },
    {
      icon: <Network className="h-8 w-8 text-warning" />,
      title: "Fragmented Rails",
      stat: "2-5%",
      description: "Each central bank or network (SWIFT, ACH, card) has its own standards, causing friction and errors on payments requiring investigations.",
      impact: "Payment errors"
    },
    {
      icon: <Zap className="h-8 w-8 text-accent" />,
      title: "No CBDC Connectivity",
      stat: "135",
      description: "Countries (98% of global GDP) are exploring CBDCs, but these new digital currencies lack easy, interoperable cross-border platforms for banks.",
      impact: "Countries exploring"
    }
  ];

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Badge className="mb-4 bg-destructive/10 text-destructive border-destructive/20">
            The Cross-Border Payment Crisis
          </Badge>
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-primary">
            A $40 Trillion Opportunity
          </h2>
          <p className="text-xl text-muted-foreground">
            Traditional cross-border payments are broken. Banks and businesses suffer from 
            slow settlements, high fees, and fragmented systems that can't handle the digital currency revolution.
          </p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {problems.map((problem, index) => (
            <Card key={index} className="relative overflow-hidden border-0 shadow-card hover:shadow-elegant transition-all duration-300 animate-slide-up" style={{ animationDelay: `${index * 0.2}s` }}>
              <CardContent className="p-8 text-center">
                <div className="mb-6 flex justify-center">
                  {problem.icon}
                </div>
                
                <div className="mb-4">
                  <div className="text-3xl font-bold text-primary mb-2">
                    {problem.stat}
                  </div>
                  <div className="text-sm text-muted-foreground">
                    {problem.impact}
                  </div>
                </div>
                
                <h3 className="text-xl font-semibold mb-4 text-foreground">
                  {problem.title}
                </h3>
                
                <p className="text-muted-foreground leading-relaxed">
                  {problem.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
        
        <div className="mt-16 text-center">
          <div className="inline-flex items-center space-x-3 bg-accent-light/20 rounded-full px-6 py-3 text-accent">
            <AlertCircle className="h-5 w-5" />
            <span className="font-semibold">
              Why Now: Project mBridge (HK, China, UAE, Thailand, Saudi Arabia) hit MVP in 2024
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Problem;