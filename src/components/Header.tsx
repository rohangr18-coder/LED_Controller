import {Menu, ShieldCheck} from 'lucide-react';
import type {LedState} from '../types/driver';

interface HeaderProps {
  ledState: LedState;
  onOpenMobileMenu: () => void;
}

export function Header({ledState, onOpenMobileMenu}: HeaderProps) {
  return (
    <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3 min-w-0">
          <button
            type="button"
            onClick={onOpenMobileMenu}
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-300 hover:bg-slate-100 hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-emerald-600 lg:hidden"
            aria-label="Open navigation menu"
          >
            <Menu className="h-5 w-5" />
          </button>

          <div className="min-w-0">
            <h1 className="truncate font-display text-base font-semibold tracking-tight text-slate-900 sm:text-xl">
              LED Control Using a Linux Device Driver
            </h1>
            <div className="mt-0.5 flex flex-wrap items-center gap-x-2.5 gap-y-0.5 text-xs text-slate-500">
              <span>Operating Systems Mini Project</span>
              <span aria-hidden="true" className="text-slate-300">·</span>
              <span className="inline-flex items-center gap-1.5 font-medium text-emerald-700">
                <ShieldCheck className="h-3.5 w-3.5 shrink-0" />
                Simulation Mode
              </span>
            </div>
          </div>
        </div>

        <div className="hidden md:flex items-center gap-4 shrink-0 text-xs">
          <div className="text-right">
            <p className="text-slate-500">
              Device: <span className="font-medium text-slate-900">Connected (Simulated)</span>
            </p>
            <p className="mt-0.5 text-slate-500">
              Driver: <span className="font-medium text-slate-900">Loaded (Simulated)</span>
              <span aria-hidden="true" className="mx-1.5 text-slate-300">·</span>
              <span className={`font-mono font-semibold ${ledState === 'ON' ? 'text-emerald-600' : 'text-slate-700'}`}>
                LED {ledState}
              </span>
            </p>
          </div>
        </div>
      </div>
    </header>
  );
}
