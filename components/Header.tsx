import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="bg-transparent print:hidden">
      <div className="container mx-auto px-4 py-4 border-b border-white/30">
        <div className="flex items-center space-x-3">
          <svg className="h-8 w-8 text-emerald-600" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
            <path fillRule="evenodd" d="M12.516 2.17a.75.75 0 0 0-1.032 0L3.32 9.343a.75.75 0 0 0-.22.53c0 .414.336.75.75.75h.5a.75.75 0 0 1 .75.75v7.5a.75.75 0 0 0 .75.75h3a.75.75 0 0 0 .75-.75V18a.75.75 0 0 1 .75-.75h2.25a.75.75 0 0 1 .75.75v1.5a.75.75 0 0 0 .75.75h3a.75.75 0 0 0 .75-.75v-7.5a.75.75 0 0 1 .75-.75h.5a.75.75 0 0 0 .75-.75.75.75 0 0 0-.22-.53l-8.164-7.173ZM12 12.25a.75.75 0 0 0-.75.75v.008c0 .414.336.75.75.75h.008a.75.75 0 0 0 .75-.75v-.008a.75.75 0 0 0-.75-.75H12Z" clipRule="evenodd" />
            <path d="M12 2.25a.75.75 0 0 1 .75.75v2.25a.75.75 0 0 1-1.5 0V3a.75.75 0 0 1 .75-.75ZM12 15a.75.75 0 0 1 .75.75v2.25a.75.75 0 0 1-1.5 0V15.75a.75.75 0 0 1 .75-.75Z" />
            <path d="m15.06 4.94-.001 2.392a.75.75 0 0 0 1.5-.001V4.94a.75.75 0 0 0-1.499.001ZM8.94 16.06l.001-2.392a.75.75 0 0 0-1.5.001v2.392a.75.75 0 0 0 1.499-.001Z" />
            <path d="M17.47 7.53a.75.75 0 0 0 1.06-1.06l-1.72-1.72a.75.75 0 0 0-1.06 1.06l1.72 1.72ZM6.53 17.47a.75.75 0 0 0 1.06-1.06l-1.72-1.72a.75.75 0 1 0-1.06 1.06l1.72 1.72Z" />
          </svg>
          <h1 className="text-2xl font-bold text-slate-800">
            Dosage Checker
          </h1>
        </div>
      </div>
    </header>
  );
};

export default Header;