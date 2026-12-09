import {HelpCircle, Info} from 'lucide-react';

const INSTRUCTIONS = [
  {
    step: '1',
    title: 'Click TURN ON to switch on the virtual LED',
    description:
      'Sends a simulated write("1") command through the Virtual File System to /dev/virtual_led. The circular LED illuminates bright green and Total ON operations increments.',
  },
  {
    step: '2',
    title: 'Click TURN OFF to switch off the virtual LED',
    description:
      'Sends a simulated write("0") command to the character driver. The virtual LED returns to its matte grey OFF state and Total OFF operations increments.',
  },
  {
    step: '3',
    title: 'Use Read Status & Observe Status Updates',
    description:
      'Click Read Status to trigger a simulated read() system call, or watch the LED Status panel for live updates to Current LED state, binary command (1 or 0), timestamps, and counters.',
  },
  {
    step: '4',
    title: 'Check Kernel Logs',
    description:
      'Inspect the Kernel Log Console to view timestamped simulated dmesg entries for driver initialization, write commands, state updates, and status read requests. Use CLEAR LOGS anytime to reset the console view.',
  },
  {
    step: '5',
    title: 'Review Command History & Reset State',
    description:
      'Verify every operation in the Command History table with Serial No., Previous/New states, and Results. Use RESET to return the virtual LED to OFF (0), or Clear History independently.',
  },
];

export function HelpInstructionsSection() {
  return (
    <section
      aria-labelledby="help-guide-heading"
      className="rounded-xl border border-slate-800/90 bg-[#0F172A]/90 p-6 sm:p-8"
    >
      <div className="flex items-center gap-2">
        <HelpCircle className="h-4 w-4 text-emerald-400" aria-hidden="true" />
        <h2
          id="help-guide-heading"
          className="font-display text-lg font-semibold tracking-tight text-white"
        >
          Help and Instructions
        </h2>
      </div>
      <p className="mt-1 text-sm text-slate-400">
        Step-by-step guide to operating and demonstrating the simulation
      </p>

      <ol className="mt-6 divide-y divide-slate-800/80 rounded-lg border border-slate-800/80 bg-[#0B1222]">
        {INSTRUCTIONS.map((item) => (
          <li key={item.step} className="flex gap-4 p-4 sm:p-5">
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-slate-700 bg-slate-900 font-mono text-xs font-semibold tabular-nums text-emerald-400">
              {item.step}
            </span>
            <div>
              <h3 className="font-display text-sm font-semibold text-white">
                {item.title}
              </h3>
              <p className="mt-1 text-sm leading-relaxed text-slate-400">
                {item.description}
              </p>
            </div>
          </li>
        ))}
      </ol>

      {/* Educational Simulation Accuracy Notice */}
      <div className="mt-6 flex items-start gap-3 rounded-lg border border-slate-800 bg-slate-900/50 p-4 text-xs leading-relaxed text-slate-300">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-sky-400" aria-hidden="true" />
        <div>
          <p className="font-semibold text-white">
            Browser-Based Educational Simulation Notice
          </p>
          <p className="mt-1 text-slate-400">
            All device driver actions, character device paths (<code className="font-mono text-slate-300">/dev/virtual_led</code>), kernel module names (<code className="font-mono text-slate-300">led_driver</code>), system calls, and <code className="font-mono text-slate-300">dmesg</code> logs shown here are software simulations running locally in browser state. No real Linux kernel module is loaded, and no physical GPIO pins or OS syscalls are executed.
          </p>
        </div>
      </div>
    </section>
  );
}
