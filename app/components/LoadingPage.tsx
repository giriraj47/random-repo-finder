'use client';

import React from 'react';

export default function LoadingPage(): React.ReactElement {
  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-white">
      {/* Background patterns for premium feel */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(#000_1px,transparent_1px)] [background-size:20px_20px]"></div>
      </div>

      <div className="relative flex flex-col items-center p-12 rounded-3xl bg-white/40 backdrop-blur-xl border border-white/20 shadow-[0_32px_64px_-12px_rgba(0,0,0,0.1)]">
        {/* Animated GitHub Logo / Icon Area */}
        <div className="relative w-24 h-24 mb-12">
          {/* Pulsing ring */}
          <div className="absolute inset-0 rounded-full bg-neutral-100 animate-ping opacity-75"></div>
          
          {/* Outer rotating border */}
          <div className="absolute inset-0 rounded-full border-t-4 border-r-4 border-transparent border-t-neutral-900 border-r-neutral-900 animate-spin"></div>
          
          {/* Inner GitHub Icon */}
          <div className="absolute inset-2 bg-neutral-900 rounded-full flex items-center justify-center shadow-xl">
             <svg fill="white" viewBox="0 0 24 24" className="w-10 h-10 animate-pulse">
                <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
              </svg>
          </div>
        </div>

        {/* Text Area */}
        <div className="text-center space-y-4 max-w-xs">
          <h2 className="text-2xl font-bold text-neutral-900 tracking-tight uppercase">
            Discovering Repos
          </h2>
          <div className="flex justify-center space-x-1">
             <div className="w-1.5 h-1.5 bg-neutral-400 rounded-full animate-bounce [animation-delay:-0.3s]"></div>
             <div className="w-1.5 h-1.5 bg-neutral-400 rounded-full animate-bounce [animation-delay:-0.15s]"></div>
             <div className="w-1.5 h-1.5 bg-neutral-400 rounded-full animate-bounce"></div>
          </div>
          <p className="text-neutral-500 text-sm font-medium leading-relaxed">
            Scanning the open source universe for your next favorite project...
          </p>
        </div>

        {/* Floating background elements for extra "premium" feel */}
        <div className="absolute -top-24 -left-24 w-64 h-64 bg-neutral-100 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"></div>
        <div className="absolute -bottom-24 -right-24 w-64 h-64 bg-neutral-100 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>
      </div>
    </div>
  );
}
