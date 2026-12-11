import {Eye, Power, PowerOff, RotateCcw} from 'lucide-react';
import type {LedState} from '../types/driver';

interface LedControlPanelProps {
  ledState: LedState;
  onTurnOn: () => void;
  onTurnOff: () => void;
  onReset: () => void;
  onReadStatus: () => void;
}

export function LedControlPanel({
  ledState,
  onTurnOn,
  onTurnOff,
  onReset,
  onReadStatus,
}: LedControlPanelProps) {
  const isOn = ledState === 'ON';

  return (
    <section
      aria-labelledby="led-control-heading"
      className="h-full rounded-xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8"
    >
      <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2
            id="led-control-heading"
            className="font-display text-lg font-semibold tracking-tight text-slate-900"
          >
            LED Control Panel
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            Write binary commands to simulated device node{' '}
            <code className="font-mono font-medium text-slate-900">/dev/virtual_led</code>
          </p>
        </div>
        <span className="font-mono text-xs text-slate-500">
          ioctl / write() interface (Simulated)
        </span>
      </div>

      <div className="mt-8 flex flex-col items-center">
        {/* Virtual LED Fixture */}
        <div className="relative flex items-center justify-center py-4">
          {/* Outer atmospheric halo when ON */}
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute h-56 w-56 rounded-full transition-all duration-300 ${
              isOn
                ? 'scale-100 bg-emerald-400/35 opacity-100 blur-2xl'
                : 'scale-90 bg-emerald-400/0 opacity-0 blur-xl'
            }`}
          />

          {/* Brushed Aluminum Bezel Ring */}
          <div className="relative flex h-44 w-44 items-center justify-center rounded-full border border-slate-300 bg-gradient-to-b from-slate-100 to-slate-200 p-3 shadow-sm sm:h-48 sm:w-48">
            {/* Inner Dark Socket for LED contrast */}
            <div className="flex h-full w-full items-center justify-center rounded-full border border-slate-400/60 bg-slate-800 p-2.5 shadow-inner">
              {/* Circular Virtual LED Dome */}
              <div
                role="img"
                aria-label={`Virtual LED is currently ${ledState}`}
                className={`relative h-full w-full rounded-full transition-all duration-200 ease-out ${
                  isOn
                    ? 'border border-emerald-300/80 bg-radial from-emerald-200 via-emerald-500 to-emerald-700 shadow-[0_0_40px_rgba(34,197,94,0.85),inset_0_4px_12px_rgba(255,255,255,0.6)]'
                    : 'border border-slate-500/60 bg-radial from-slate-300 via-slate-400 to-slate-600 shadow-[inset_0_4px_10px_rgba(255,255,255,0.28),inset_0_-8px_16px_rgba(0,0,0,0.35)]'
                }`}
              >
                {/* Glass lens specular reflection */}
                <div
                  aria-hidden="true"
                  className={`absolute top-4 left-6 h-8 w-14 -rotate-25 rounded-full blur-[1px] transition-opacity duration-200 ${
                    isOn ? 'bg-white/70 opacity-95' : 'bg-white/40 opacity-60'
                  }`}
                />
                {/* Internal cathode/anode filament silhouette */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 flex items-center justify-center"
                >
                  <div
                    className={`h-8 w-8 rounded-full transition-all duration-200 ${
                      isOn ? 'bg-white/45 blur-sm' : 'bg-slate-700/35'
                    }`}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Dual-coded state indicator */}
        <div className="mt-4 text-center">
          <p className="text-xs font-medium tracking-wide text-slate-500">
            Virtual Hardware Output
          </p>
          <p
            className={`mt-1 font-mono text-2xl font-semibold tabular-nums transition-colors duration-200 ${
              isOn ? 'text-emerald-600' : 'text-slate-700'
            }`}
          >
            {isOn ? 'LED ON · Logic 1' : 'LED OFF · Logic 0'}
          </p>
        </div>

        {/* Primary Action Buttons */}
        <div className="mt-8 grid w-full max-w-md grid-cols-1 gap-3 sm:grid-cols-2">
          <button
            type="button"
            onClick={onTurnOn}
            title="Send simulated write('1') command to /dev/virtual_led to turn the LED ON"
            className={`inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold whitespace-nowrap transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600 ${
              isOn
                ? 'border border-emerald-300 bg-emerald-50 text-emerald-800 hover:bg-emerald-100'
                : 'bg-emerald-600 text-white shadow-sm hover:bg-emerald-700 active:scale-[0.98]'
            }`}
          >
            <Power className="h-4 w-4 shrink-0" />
            <span>TURN ON</span>
          </button>

          <button
            type="button"
            onClick={onTurnOff}
            title="Send simulated write('0') command to /dev/virtual_led to turn the LED OFF"
            className={`inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold whitespace-nowrap transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-600 ${
              !isOn
                ? 'border border-slate-300 bg-slate-100 text-slate-800 hover:bg-slate-200'
                : 'border border-slate-900 bg-slate-900 text-white hover:bg-slate-800 active:scale-[0.98]'
            }`}
          >
            <PowerOff className="h-4 w-4 shrink-0" />
            <span>TURN OFF</span>
          </button>
        </div>

        {/* Secondary Actions: Read Status & Reset */}
        <div className="mt-3 grid w-full max-w-md grid-cols-1 gap-3 sm:grid-cols-2">
          <button
            type="button"
            onClick={onReadStatus}
            title="Simulate a read() system call from /dev/virtual_led to inspect current LED state"
            className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-4 py-2 text-sm font-medium text-slate-700 whitespace-nowrap transition-colors duration-150 hover:border-slate-300 hover:bg-slate-100 hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-emerald-600"
          >
            <Eye className="h-4 w-4 shrink-0 text-slate-500" />
            <span>Read Status</span>
          </button>

          <button
            type="button"
            onClick={onReset}
            title="Reset virtual LED state back to initial OFF (0) state"
            className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-4 py-2 text-sm font-medium text-slate-700 whitespace-nowrap transition-colors duration-150 hover:border-amber-300 hover:bg-amber-50 hover:text-amber-800 focus-visible:outline-2 focus-visible:outline-amber-600"
          >
            <RotateCcw className="h-4 w-4 shrink-0 text-slate-500" />
            <span>RESET</span>
          </button>
        </div>
      </div>
    </section>
  );
}
