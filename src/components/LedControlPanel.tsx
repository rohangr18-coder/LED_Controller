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
      className="h-full rounded-xl border border-slate-800/90 bg-gradient-to-b from-[#0F172A] to-[#0B1222] p-6 sm:p-8"
    >
      <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2
            id="led-control-heading"
            className="font-display text-lg font-semibold tracking-tight text-white"
          >
            LED Control Panel
          </h2>
          <p className="mt-1 text-sm text-slate-400">
            Write binary commands to simulated device node{' '}
            <code className="font-mono text-slate-200">/dev/virtual_led</code>
          </p>
        </div>
        <span className="font-mono text-xs text-slate-400">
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
                ? 'scale-100 bg-emerald-500/20 opacity-100 blur-2xl'
                : 'scale-90 bg-emerald-500/0 opacity-0 blur-xl'
            }`}
          />

          {/* Metallic PCB Bezel Ring */}
          <div className="relative flex h-44 w-44 items-center justify-center rounded-full border border-slate-700/80 bg-gradient-to-b from-slate-800 to-slate-950 p-3 shadow-inner sm:h-48 sm:w-48">
            {/* Inner Socket */}
            <div className="flex h-full w-full items-center justify-center rounded-full border border-slate-900 bg-slate-950 p-2.5">
              {/* Circular Virtual LED Dome */}
              <div
                role="img"
                aria-label={`Virtual LED is currently ${ledState}`}
                className={`relative h-full w-full rounded-full transition-all duration-200 ease-out ${
                  isOn
                    ? 'border border-emerald-300/70 bg-radial from-emerald-200 via-emerald-500 to-emerald-700 shadow-[0_0_45px_rgba(34,197,94,0.85),inset_0_4px_12px_rgba(255,255,255,0.55)]'
                    : 'border border-slate-600/50 bg-radial from-slate-500 via-slate-600 to-slate-800 shadow-[inset_0_4px_10px_rgba(255,255,255,0.12),inset_0_-8px_16px_rgba(0,0,0,0.6)]'
                }`}
              >
                {/* Glass lens specular reflection */}
                <div
                  aria-hidden="true"
                  className={`absolute top-4 left-6 h-8 w-14 -rotate-25 rounded-full blur-[1px] transition-opacity duration-200 ${
                    isOn ? 'bg-white/60 opacity-90' : 'bg-white/20 opacity-50'
                  }`}
                />
                {/* Internal cathode/anode filament silhouette */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 flex items-center justify-center"
                >
                  <div
                    className={`h-8 w-8 rounded-full transition-all duration-200 ${
                      isOn ? 'bg-white/40 blur-sm' : 'bg-slate-900/35'
                    }`}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Dual-coded state indicator */}
        <div className="mt-4 text-center">
          <p className="text-xs font-medium tracking-wide text-slate-400">
            Virtual Hardware Output
          </p>
          <p
            className={`mt-1 font-mono text-2xl font-semibold tabular-nums transition-colors duration-200 ${
              isOn ? 'text-emerald-400' : 'text-slate-300'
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
            className={`inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold whitespace-nowrap transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400 ${
              isOn
                ? 'border border-emerald-500/50 bg-emerald-500/20 text-emerald-300 hover:bg-emerald-500/30'
                : 'bg-emerald-600 text-white shadow-lg shadow-emerald-950/50 hover:bg-emerald-500 active:scale-[0.98]'
            }`}
          >
            <Power className="h-4 w-4 shrink-0" />
            <span>TURN ON</span>
          </button>

          <button
            type="button"
            onClick={onTurnOff}
            title="Send simulated write('0') command to /dev/virtual_led to turn the LED OFF"
            className={`inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold whitespace-nowrap transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-400 ${
              !isOn
                ? 'border border-slate-600 bg-slate-800 text-slate-200 hover:bg-slate-700'
                : 'border border-slate-600 bg-slate-800 text-white hover:bg-slate-700 active:scale-[0.98]'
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
            className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-slate-700/90 bg-slate-900/70 px-4 py-2 text-sm font-medium text-slate-300 whitespace-nowrap transition-colors duration-150 hover:border-slate-600 hover:bg-slate-800 hover:text-white focus-visible:outline-2 focus-visible:outline-emerald-400"
          >
            <Eye className="h-4 w-4 shrink-0 text-slate-400" />
            <span>Read Status</span>
          </button>

          <button
            type="button"
            onClick={onReset}
            title="Reset virtual LED state back to initial OFF (0) state"
            className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-slate-700/90 bg-slate-900/70 px-4 py-2 text-sm font-medium text-slate-300 whitespace-nowrap transition-colors duration-150 hover:border-amber-500/40 hover:bg-amber-500/10 hover:text-amber-300 focus-visible:outline-2 focus-visible:outline-amber-400"
          >
            <RotateCcw className="h-4 w-4 shrink-0 text-slate-400" />
            <span>RESET</span>
          </button>
        </div>
      </div>
    </section>
  );
}
