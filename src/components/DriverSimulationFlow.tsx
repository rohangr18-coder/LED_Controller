import {ArrowDown, ArrowRight, Cpu, HardDrive, Layers, TerminalSquare} from 'lucide-react';
import type {LedState, PipelineStage} from '../types/driver';

interface DriverSimulationFlowProps {
  ledState: LedState;
  activeStage: PipelineStage;
  lastSyscallLabel: string;
}

const STAGES = [
  {
    step: 1,
    stageKey: 'user_app' as PipelineStage,
    title: 'User Application Sends Command',
    description:
      'User space program writes "1" (ON) or "0" (OFF) to the opened file descriptor for /dev/virtual_led.',
  },
  {
    step: 2,
    stageKey: 'syscall' as PipelineStage,
    title: 'Write Operation Receives Command',
    description:
      'VFS routes the simulated write() system call across the user-kernel boundary using copy_from_user().',
  },
  {
    step: 3,
    stageKey: 'driver' as PipelineStage,
    title: 'Driver Processes Command',
    description:
      'Simulated led_driver parses the incoming byte buffer, validates "1" or "0", and executes led_write().',
  },
  {
    step: 4,
    stageKey: 'virtual_led' as PipelineStage,
    title: 'LED State Is Updated',
    description:
      'Simulated hardware register toggles virtual output state between ON (1) and OFF (0) immediately.',
  },
  {
    step: 5,
    stageKey: 'read_back' as PipelineStage,
    title: 'Read Operation Returns State',
    description:
      'Simulated read() syscall invokes led_read() and copies the current state back to user space via copy_to_user().',
  },
];

export function DriverSimulationFlow({
  ledState,
  activeStage,
  lastSyscallLabel,
}: DriverSimulationFlowProps) {
  const nodes: Array<{
    id: PipelineStage;
    title: string;
    subtitle: string;
    space: string;
    icon: typeof TerminalSquare;
  }> = [
    {
      id: 'user_app',
      title: 'User Application',
      subtitle: 'echo "1" > /dev/virtual_led',
      space: 'User Space (Simulated)',
      icon: TerminalSquare,
    },
    {
      id: 'syscall',
      title: 'System Call',
      subtitle: lastSyscallLabel,
      space: 'VFS Interface (Simulated)',
      icon: Layers,
    },
    {
      id: 'driver',
      title: 'Character Device Driver',
      subtitle: 'Module: led_driver',
      space: 'Kernel Space (Simulated)',
      icon: Cpu,
    },
    {
      id: 'virtual_led',
      title: 'Virtual LED',
      subtitle: `State: ${ledState} (${ledState === 'ON' ? '1' : '0'})`,
      space: 'Virtual Output (Simulated)',
      icon: HardDrive,
    },
  ];

  return (
    <section
      aria-labelledby="driver-simulation-heading"
      className="rounded-xl border border-slate-800/90 bg-[#0F172A]/90 p-6 sm:p-8"
    >
      <div className="flex flex-col gap-3 border-b border-slate-800/80 pb-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2
            id="driver-simulation-heading"
            className="font-display text-lg font-semibold tracking-tight text-white"
          >
            Linux Device Driver Simulation
          </h2>
          <p className="mt-1 text-sm text-slate-400">
            Simulated execution pipeline from user space to virtual hardware
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-xs text-slate-300">
          <span>
            Device Path: <strong className="font-semibold text-emerald-400">/dev/virtual_led</strong>
          </span>
          <span aria-hidden="true" className="text-slate-600">·</span>
          <span>
            Driver Name: <strong className="font-semibold text-white">led_driver</strong>
          </span>
          <span aria-hidden="true" className="text-slate-600">·</span>
          <span className="text-slate-400">All operations simulated</span>
        </div>
      </div>

      {/* 4-Node Visual Flow */}
      <div className="mt-6 flex flex-col items-stretch gap-2 lg:flex-row lg:items-stretch">
        {nodes.map((node, index) => {
          const Icon = node.icon;
          const isHighlighted =
            activeStage === node.id ||
            (activeStage === 'read_back' && (node.id === 'driver' || node.id === 'user_app'));

          return (
            <div key={node.id} className="contents">
              <div
                className={`flex flex-1 flex-col justify-between rounded-lg border p-4 transition-all duration-200 ${
                  isHighlighted
                    ? 'border-emerald-400/80 bg-emerald-500/12 shadow-[0_0_24px_rgba(16,185,129,0.18)]'
                    : 'border-slate-800 bg-[#0B1222]'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-medium text-slate-400">
                    {node.space}
                  </span>
                  <Icon
                    className={`h-4 w-4 shrink-0 transition-colors ${
                      isHighlighted ? 'text-emerald-400' : 'text-slate-500'
                    }`}
                  />
                </div>
                <div className="mt-3">
                  <h3 className="font-display text-sm font-semibold text-white">
                    {node.title}
                  </h3>
                  <p className="mt-1 truncate font-mono text-xs text-slate-400" title={node.subtitle}>
                    {node.subtitle}
                  </p>
                </div>
              </div>

              {index < nodes.length - 1 && (
                <div
                  aria-hidden="true"
                  className="flex shrink-0 items-center justify-center py-0.5 text-slate-600 lg:px-1 lg:py-0"
                >
                  <ArrowDown className="h-4 w-4 lg:hidden" />
                  <ArrowRight
                    className={`hidden h-4 w-4 transition-colors lg:block ${
                      isHighlighted ? 'text-emerald-400' : 'text-slate-600'
                    }`}
                  />
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* 5-Stage Pipeline Breakdown */}
      <div className="mt-8">
        <h3 className="text-sm font-semibold text-slate-200">
          Simulated Driver Execution Stages
        </h3>
        <div className="mt-3 grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-5">
          {STAGES.map((item) => {
            const isActive = activeStage === item.stageKey;
            return (
              <div
                key={item.step}
                className={`rounded-lg border p-4 transition-colors duration-200 ${
                  isActive
                    ? 'border-emerald-500/60 bg-emerald-500/10'
                    : 'border-slate-800/80 bg-[#0B1222]/80'
                }`}
              >
                <p
                  className={`font-mono text-xs font-semibold tabular-nums ${
                    isActive ? 'text-emerald-400' : 'text-slate-400'
                  }`}
                >
                  Stage 0{item.step}
                </p>
                <h4 className="mt-1.5 font-display text-sm font-semibold text-white">
                  {item.title}
                </h4>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
