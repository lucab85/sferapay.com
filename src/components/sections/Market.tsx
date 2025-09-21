import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { TrendingUp, DollarSign, Globe2, Target } from "lucide-react";

const Market = () => {
  const marketStats = [
    {
      icon: <Globe2 className="h-8 w-8 text-accent" />,
      value: "$40T",
      label: "Cross-Border Flows",
      description: "2024 volume growing 5% annually with Asia-Middle East corridors surging",
      growth: 95
    },
    {
      icon: <DollarSign className="h-8 w-8 text-success" />,
      value: "$220B",
      label: "Payment Revenues",
      description: "Global cross-border payment revenues in 2024, projected $320B+ by 2030",
      growth: 85
    },
    {
      icon: <Target className="h-8 w-8 text-warning" />,
      value: "0.1%",
      label: "Market Share Target",
      description: "Even a tiny share equals $40B opportunity - massive upside for new rails",
      growth: 100
    }
  ];

  const competitiveAdvantages = [
    {
      category: "vs. SWIFT & Legacy",
      advantage: "Complements SWIFT with digital currency settlement",
      detail: "Seconds 24/7 vs. T+2 traditional rails"
    },
    {
      category: "vs. Consortium Projects", 
      advantage: "Agile, neutral, multi-CBDC by design",
      detail: "Aligns with public-sector projects vs. closed bank networks"
    },
    {
      category: "vs. Crypto Solutions",
      advantage: "Uses official CBDCs satisfying regulators",
      detail: "Last-mile integration without in-house blockchain development"
    }
  ];

  return (
    <section id="market" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Badge className="mb-4 bg-success/10 text-success border-success/20">
            Market Opportunity
          </Badge>
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-primary">
            $40 Trillion Market
          </h2>
          <p className="text-xl text-muted-foreground">
            Cross-border payments exceeded $40 trillion in 2024. B2B flows dominate (~$39T) 
            with massive revenue opportunity and clear first-mover advantage.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-20">
          {marketStats.map((stat, index) => (
            <Card key={index} className="border-0 shadow-card hover:shadow-elegant transition-all duration-300 animate-slide-up" style={{ animationDelay: `${index * 0.2}s` }}>
              <CardContent className="p-8 text-center">
                <div className="mb-6 flex justify-center">
                  {stat.icon}
                </div>
                
                <div className="text-4xl font-bold text-primary mb-2">
                  {stat.value}
                </div>
                
                <h3 className="text-lg font-semibold mb-4 text-foreground">
                  {stat.label}
                </h3>
                
                <p className="text-sm text-muted-foreground mb-6 leading-relaxed">
                  {stat.description}
                </p>
                
                <div className="space-y-2">
                  <div className="flex justify-between text-xs text-muted-foreground">
                    <span>Growth Potential</span>
                    <span>{stat.growth}%</span>
                  </div>
                  <Progress value={stat.growth} className="h-2" />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold text-primary mb-4">
              Competitive Differentiation
            </h3>
            <p className="text-lg text-muted-foreground">
              SpherePay's unique positioning at the crossroads of fintech innovation and central bank infrastructure
            </p>
          </div>

          <div className="space-y-6">
            {competitiveAdvantages.map((item, index) => (
              <Card key={index} className="border-0 shadow-card animate-slide-up" style={{ animationDelay: `${(index + 3) * 0.2}s` }}>
                <CardContent className="p-6">
                  <div className="flex flex-col md:flex-row md:items-center justify-between space-y-3 md:space-y-0">
                    <div className="flex-1">
                      <div className="flex items-center space-x-3 mb-2">
                        <Badge variant="outline" className="bg-accent/10 text-accent border-accent/30">
                          {item.category}
                        </Badge>
                      </div>
                      <h4 className="font-semibold text-foreground text-lg">
                        {item.advantage}
                      </h4>
                    </div>
                    <div className="text-sm text-muted-foreground md:text-right md:max-w-xs">
                      {item.detail}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        <div className="mt-16 text-center">
          <div className="inline-flex items-center space-x-3 bg-accent-light/20 rounded-full px-8 py-4">
            <TrendingUp className="h-6 w-6 text-accent" />
            <span className="font-semibold text-accent text-lg">
              Why Now: 135 countries (98% of global GDP) exploring CBDCs with mBridge MVP ready
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Market;