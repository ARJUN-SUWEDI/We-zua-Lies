import React from 'react';
import { ThemeToggle } from '../ThemeToggle';

const Header = () => {
  return (
    <header className="fixed top-0 left-0 w-full bg-background/80 backdrop-blur-sm z-50 border-b">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <div className="font-bold text-lg">Your Name</div>
        <nav className="hidden md:flex items-center space-x-6">
          <a href="#projects" className="hover:text-primary transition-colors">Projects</a>
          <a href="#about" className="hover:text-primary transition-colors">About</a>
          <a href="#blog" className="hover:text-primary transition-colors">Blog</a>
          <a href="#contact" className="hover:text-primary transition-colors">Contact</a>
        </nav>
        <div>
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
};

export default Header; 