import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-transparent mt-12 print:hidden">
      <div className="container mx-auto px-4 py-6 text-center text-slate-600">
        <p>&copy; {new Date().getFullYear()} Patient Safe Dosage Checker. All Rights Reserved.</p>
        <p className="text-xs mt-2">This is an AI-powered tool and not a substitute for professional medical advice.</p>
      </div>
    </footer>
  );
};

export default Footer;