import { Github, Instagram, Twitter } from 'lucide-react';
import Logo from '../icons/logo';

export default function Footer() {
  return (
    <footer className="w-full bg-background border-t mt-auto">
      <div className="container mx-auto px-4 py-6 flex flex-col md:flex-row items-center justify-between">
        <div className="mb-4 md:mb-0">
            <Logo />
        </div>
        <div className="text-center text-sm text-muted-foreground mb-4 md:mb-0">
          <p>&copy; {new Date().getFullYear()} Café AURA. All rights reserved.</p>
          <p>123 Coffee Lane, Flavor Town, USA</p>
        </div>
        <div className="flex items-center space-x-4">
          <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
            <Instagram className="h-5 w-5" />
            <span className="sr-only">Instagram</span>
          </a>
          <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
            <Twitter className="h-5 w-5" />
            <span className="sr-only">Twitter</span>
          </a>
          <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
            <Github className="h-5 w-5" />
            <span className="sr-only">Github</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
