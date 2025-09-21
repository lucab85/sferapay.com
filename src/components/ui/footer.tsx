import { Separator } from "@/components/ui/separator";

const Footer = () => {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="h-8 w-8 rounded bg-accent"></div>
              <span className="text-xl font-bold">FlowPay Global</span>
            </div>
            <p className="text-primary-foreground/80 text-sm leading-relaxed">
              Bridging digital currencies for seamless global payments through CBDC networks.
            </p>
          </div>
          
          <div>
            <h3 className="font-semibold mb-4">Platform</h3>
            <ul className="space-y-2 text-sm text-primary-foreground/80">
              <li><a href="#solution" className="hover:text-accent transition-colors">Solution</a></li>
              <li><a href="#" className="hover:text-accent transition-colors">API Documentation</a></li>
              <li><a href="#" className="hover:text-accent transition-colors">Integration Guide</a></li>
              <li><a href="#" className="hover:text-accent transition-colors">Compliance</a></li>
            </ul>
          </div>
          
          <div>
            <h3 className="font-semibold mb-4">Company</h3>
            <ul className="space-y-2 text-sm text-primary-foreground/80">
              <li><a href="#team" className="hover:text-accent transition-colors">About</a></li>
              <li><a href="#" className="hover:text-accent transition-colors">Careers</a></li>
              <li><a href="#" className="hover:text-accent transition-colors">Press</a></li>
              <li><a href="#contact" className="hover:text-accent transition-colors">Contact</a></li>
            </ul>
          </div>
          
          <div>
            <h3 className="font-semibold mb-4">Resources</h3>
            <ul className="space-y-2 text-sm text-primary-foreground/80">
              <li><a href="#" className="hover:text-accent transition-colors">CBDC Research</a></li>
              <li><a href="#" className="hover:text-accent transition-colors">Whitepapers</a></li>
              <li><a href="#" className="hover:text-accent transition-colors">Case Studies</a></li>
              <li><a href="#" className="hover:text-accent transition-colors">Blog</a></li>
            </ul>
          </div>
        </div>
        
        <Separator className="bg-primary-foreground/20 mb-6" />
        
        <div className="flex flex-col md:flex-row justify-between items-center text-sm text-primary-foreground/60">
          <p>© 2024 FlowPay Global. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-accent transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-accent transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-accent transition-colors">Security</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;