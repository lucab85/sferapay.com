import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { User, Users, Calendar, Target } from "lucide-react";

const Team = () => {
  const roadmapItems = [
    {
      quarter: "Q4 2025",
      title: "Complete MVP",
      description: "Secure pilot MOUs with banks, apply for mBridge sandbox access",
      status: "current"
    },
    {
      quarter: "1H 2026", 
      title: "Execute Pilots",
      description: "UAE-Asia corridor pilots, measure settlement time and cost reduction KPIs",
      status: "upcoming"
    },
    {
      quarter: "2H 2026",
      title: "Scale Operations", 
      description: "Convert pilots to paying customers, expand corridors, build enterprise features",
      status: "future"
    },
    {
      quarter: "2027+",
      title: "Global Expansion",
      description: "Scale as CBDC networks proliferate, capture meaningful volume of $290T+ flows",
      status: "future"
    }
  ];

  return (
    <section id="team" className="py-20 bg-gradient-subtle">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-16">
          {/* Team Section */}
          <div>
            <Badge className="mb-4 bg-primary/10 text-primary border-primary/20">
              Leadership Team
            </Badge>
            <h2 className="text-4xl font-bold mb-8 text-primary">
              Domain Expertise Meets Innovation
            </h2>
            
            <Card className="border-0 shadow-elegant mb-8">
              <CardContent className="p-8">
                <div className="flex items-start space-x-4 mb-6">
                  <div className="h-16 w-16 bg-gradient-hero rounded-full flex items-center justify-center">
                    <User className="h-8 w-8 text-white" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-foreground mb-1">
                      Luca Berton
                    </h3>
                    <div className="text-accent font-semibold mb-3">
                      Founder & CEO
                    </div>
                    <p className="text-muted-foreground leading-relaxed">
                      Ex-JPMorgan, Red Hat, Dell Technologies. 18+ years in cloud infrastructure and banking IT. 
                      Author of 7 tech books, veteran of open-source communities with 100k+ developer following.
                    </p>
                  </div>
                </div>
                
                <div className="grid grid-cols-3 gap-4 pt-6 border-t border-border/50">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-primary">18+</div>
                    <div className="text-xs text-muted-foreground">Years Experience</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-accent">100k+</div>
                    <div className="text-xs text-muted-foreground">Developer Community</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-success">7</div>
                    <div className="text-xs text-muted-foreground">Tech Books</div>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <div className="space-y-4">
              <div className="flex items-center space-x-3 text-muted-foreground">
                <Users className="h-5 w-5 text-accent" />
                <span className="font-medium">Planned Hires:</span>
              </div>
              <div className="pl-8 space-y-2 text-sm text-muted-foreground">
                <div>• CTO/Blockchain Lead - EVM, Corda expertise for banking</div>
                <div>• Head of Partnerships - Former banker for sales cycles</div>
                <div>• Lead Engineer - Full-stack development acceleration</div>
              </div>
              
              <div className="flex items-center space-x-3 text-muted-foreground mt-6">
                <Target className="h-5 w-5 text-accent" />
                <span className="font-medium">Advisors:</span>
              </div>
              <div className="pl-8 text-sm text-muted-foreground">
                Ex-central banker (CBDC specialist) and compliance advisor
              </div>
            </div>
          </div>

          {/* Roadmap Section */}
          <div>
            <Badge className="mb-4 bg-accent/10 text-accent border-accent/20">
              Roadmap & Milestones
            </Badge>
            <h2 className="text-4xl font-bold mb-8 text-primary">
              Path to Market Leadership
            </h2>
            
            <div className="space-y-6">
              {roadmapItems.map((item, index) => (
                <Card 
                  key={index} 
                  className={`border-0 shadow-card transition-all duration-300 animate-slide-up ${
                    item.status === 'current' ? 'shadow-glow border-2 border-accent/30' : ''
                  }`}
                  style={{ animationDelay: `${index * 0.2}s` }}
                >
                  <CardContent className="p-6">
                    <div className="flex items-start space-x-4">
                      <div className={`flex-shrink-0 w-12 h-12 rounded-lg flex items-center justify-center ${
                        item.status === 'current' ? 'bg-accent text-white' :
                        item.status === 'upcoming' ? 'bg-warning/20 text-warning' :
                        'bg-muted text-muted-foreground'
                      }`}>
                        <Calendar className="h-6 w-6" />
                      </div>
                      
                      <div className="flex-1">
                        <div className="flex items-center space-x-3 mb-2">
                          <span className="text-sm font-semibold text-accent">
                            {item.quarter}
                          </span>
                          {item.status === 'current' && (
                            <Badge className="bg-accent/20 text-accent border-accent/30 text-xs">
                              In Progress
                            </Badge>
                          )}
                        </div>
                        
                        <h3 className="text-lg font-semibold text-foreground mb-2">
                          {item.title}
                        </h3>
                        
                        <p className="text-muted-foreground text-sm leading-relaxed">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
            
            <div className="mt-8 p-6 bg-accent/5 rounded-lg border border-accent/20">
              <p className="text-sm text-muted-foreground text-center">
                <span className="font-semibold text-accent">First-mover advantage:</span> Building the picks 
                and shovels for next-generation global payments at the perfect inflection point.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Team;