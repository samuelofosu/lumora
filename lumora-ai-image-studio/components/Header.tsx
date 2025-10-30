
import React from 'react';
import { LightbulbIcon } from './IconComponents';

const Header: React.FC = () => {
  return (
    <header className="text-center py-6 md:py-10">
      <div className="flex items-center justify-center gap-3">
        <LightbulbIcon className="w-8 h-8 md:w-10 md:h-10 text-brand-gold" />
        <h1 className="text-3xl md:text-5xl font-bold tracking-tight text-white">
          Lumora <span className="text-brand-gold">AI</span> Image Studio
        </h1>
      </div>
      <p className="mt-3 text-lg text-slate-300 max-w-2xl mx-auto">
        Craft stunning visuals from your imagination. Describe, select, and create.
      </p>
    </header>
  );
};

export default Header;
