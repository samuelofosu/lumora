
import React from 'react';
import { LightbulbIcon } from './IconComponents';

const Loader: React.FC = () => {
  return (
    <div className="relative overflow-hidden rounded-xl shadow-lg bg-slate-800 border border-slate-700 aspect-square animate-pulse">
      <div className="flex items-center justify-center h-full">
        <LightbulbIcon className="w-12 h-12 text-slate-700" />
      </div>
       <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-transparent via-slate-700/50 to-transparent -translate-x-full animate-[shimmer_1.5s_infinite]"></div>
    </div>
  );
};

export default Loader;
