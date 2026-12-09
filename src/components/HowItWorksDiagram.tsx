import {
  AppWindow,
  ArrowDown,
  ArrowRight,
  Cpu,
  Layers,
  Lightbulb,
  User,
} from 'lucide-react';
import type {LedState} from '../types/driver';

interface HowItWorksDiagramProps {
  ledState: LedState;
}

export function HowItWorksDiagram({ledState}: HowItWorksDiagramProps) {
  const isOn = ledState === 'ON';

  const blocks = [
    {
      step: '01',
      title: 'User',
      layer: 'Human Operator',
      detail: 'Clicks TURN ON / TURN OFF or runs CLI command',
      icon: User,
      highlight: false,
    },
    {
      step: '02',
      title: 'Application',
      layer: 'User Space',
      detail: 'Opens /dev/virtual_led and writes "1" or "0"',
      icon: AppWindow,
      highlight: false,
    },
    {
      step: '03',
      title: 'System Call',
      layer: 'Kernel Interface',
      detail: 'Traps into kernel via open(), write(), read()',
      icon: Layers,
      highlight: false,
    },
    {
      step: '04',
      title: 'Device Driver',
      layer: 'Kernel Space',
      detail: 'led_driver parses input and updates state',
      icon: Cpu,
      highlight: false,
    },
    {
      step: '05',
      title: 'LED',
      layer: 'Virtual Output',
      detail: isOn ? 'Illuminated ON (Logic 1)' : 'Powered OFF (Logic 0)',
      icon: Lightbulb,
      highlight: isOn,
    },
  ];

  return (
    <section
      aria-labelledby="how-it-works-heading"
      className="rounded-xl border border-slate-800/90 bg-[#0F172A]/90 p-6 sm:p-8"
    >
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2
            id="how-it-works-heading"
            className="font-display text-lg font-semibold tracking-tight text-white"
          >
            How It Works
          </h2>
          <p className="mt-1 text-sm text-slate-400">
            End-to-end architecture path from user interaction to simulated LED hardware
          </p>
        </div>
        <span className="font-mono text-xs text-slate-400">
          Simulated Architecture Diagram
        </span>
      </div>

      {/* Privilege Boundary Legend */}
      <div className="mt-6 grid grid-cols-1 gap-3 text-xs sm:grid-cols-3">
        <div className="rounded-lg border border-slate-800/80 bg-[#0B1222] px-4 py-2.5">
          <span className="font-medium text-slate-200">User Space (Steps 01–02)</span>
          <span className="block text-slate-400">Unprivileged application execution</span>
        </div>
        <div className="rounded-lg border border-slate-800/80 bg-[#0B1222] px-4 py-2.5">
          <span className="font-medium text-sky-300">System Call Boundary (Step 03)</span>
          <span className="block text-slate-400">Controlled transition to kernel mode</span>
        </div>
        <div className="rounded-lg border border-slate-800/80 bg-[#0B1222] px-4 py-2.5">
          <span className="font-medium text-emerald-300">Kernel & Virtual Output (Steps 04–05)</span>
          <span className="block text-slate-400">Simulated driver logic and LED register</span>
        </div>
      </div>

      {/* 5-Node Horizontal / Vertical Flow */}
      <div className="mt-6 flex flex-col items-stretch gap-2 xl:flex-row xl:items-center">
        {blocks.map((block, index) => {
          const Icon = block.icon;
          return (
            <div key={block.step} className="contents">
              <div
                className={`flex flex-1 flex-col justify-between rounded-lg border p-4 transition-colors duration-200 ${
                  block.highlight
                    ? 'border-emerald-500/60 bg-emerald-500/10'
                    : 'border-slate-800 bg-[#0B1222]'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs font-semibold tabular-nums text-slate-400">
                    {block.step}
                  </span>
                  <Icon
                    className={`h-4 w-4 shrink-0 ${
                      block.highlight ? 'text-emerald-400' : 'text-slate-400'
                    }`}
                    aria-hidden="true"
                  />
                </div>
                <div className="mt-3">
                  <h3 className="font-display text-base font-semibold text-white">
                    {block.title}
                  </h3>
                  <p className="mt-0.5 text-xs font-medium text-slate-400">
                    {block.layer}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-slate-300">
                    {block.detail}
                  </p>
                </div>
              </div>

              {index < blocks.length - 1 && (
                <div
                  aria-hidden="true"
                  className="flex shrink-0 items-center justify-center py-0.5 text-slate-500 xl:px-1 xl:py-0"
                >
                  <ArrowDown className="h-4 w-4 xl:hidden" />
                  <ArrowRight className="hidden h-4 w-4 xl:block" />
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
