
import React from 'react';

const ApiKeyInstructions: React.FC = () => {
  return (
    <div className="mt-12 max-w-3xl mx-auto p-6 bg-brand-blue-light border border-slate-700 rounded-xl shadow-lg text-slate-300">
      <h2 className="text-xl font-bold text-brand-gold mb-4">Welcome to Lumora AI Image Studio!</h2>
      <p className="mb-3">
        To start generating images, you need to connect your Gemini API key. This application is configured to read the key from an environment variable.
      </p>
      <div className="space-y-4 text-sm">
        <div>
          <h3 className="font-semibold text-white">How to connect your API key:</h3>
          <ol className="list-decimal list-inside mt-2 space-y-1 pl-2">
            <li>Obtain your API key from Google AI Studio.</li>
            <li>
              Set it as an environment variable named <code className="bg-slate-900 text-amber-300 px-1 py-0.5 rounded">API_KEY</code> in the environment where this application is running.
            </li>
            <li>Once the key is set, refresh this page and start creating!</li>
          </ol>
        </div>
        <p className="pt-2 border-t border-slate-700">
          This app does not store your API key. It is used directly from the secure environment variable for each request you make.
        </p>
      </div>
    </div>
  );
};

export default ApiKeyInstructions;
