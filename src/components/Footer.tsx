import React from 'react';

const Footer = () => {
  return (
    <footer className="border-t">
      <div className="container mx-auto px-4 py-6 text-center text-muted-foreground">
        <p>&copy; {new Date().getFullYear()} Your Name. All rights reserved.</p>
        <p className="text-sm mt-2">
          Built with <a href="https://nextjs.org/" target="_blank" rel="noopener noreferrer" className="hover:text-primary">Next.js</a> and <a href="https://tailwindcss.com/" target="_blank" rel="noopener noreferrer" className="hover:text-primary">Tailwind CSS</a>. Deployed on <a href="https://vercel.com/" target="_blank" rel="noopener noreferrer" className="hover:text-primary">Vercel</a>.
        </p>
      </div>
    </footer>
  );
};

export default Footer; 