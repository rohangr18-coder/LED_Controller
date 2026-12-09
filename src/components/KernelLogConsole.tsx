import {Terminal, Trash2} from 'lucide-react';
import {useState} from 'react';
import type {KernelLogEntry, LogLevel} from '../types/driver';

interface KernelLogConsoleProps {
  logs: KernelLogEntry[];
  onClearLogs: () => void;
}

export function KernelLogConsole({logs, onClearLogs}: KernelLogConsoleProps) {
  const [filter, setFilter] = useState<'ALL' | LogLevel>('ALL');

  const filteredLogs =
    filter === 'ALL' ? logs : logs.filter((entry) => entry.level === filter);

  return (
    <section
      aria-labelledby="kernel-logs-heading"
      className="flex flex-col rounded-xl border border-slate-800/90 bg-[#0F172A]/90 p-6 sm:p-8"
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="flex items-center gap-2">
            <Terminal className="h-4 w-4 text-emerald-400" aria-hidden="true" />
            <h2
              id="kernel-logs-heading"
              className="font-display text-lg font-semibold tracking-tight text-white"
            >
              Kernel Log Console
            </h2>
          </div>
          <p className="mt-1 text-sm text-slate-400">
            Simulated <code className="font-mono text-slate-200">dmesg</code> ring buffer for{' '}
            <code className="font-mono text-slate-200">led_driver</code>
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div
            role="group"
            aria-label="Filter kernel log levels"
            className="inline-flex rounded-lg border border-slate-800 bg-[#0B1222] p-1"
          >
            {(['ALL', 'INFO', 'WARN'] as const).map((level) => (
              <button
                key={level}
                type="button"
                onClick={() => setFilter(level)}
                className={`rounded-md px-2.5 py-1 text-xs font-medium whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-emerald-400 ${
                  filter === level
                    ? 'bg-slate-800 text-white'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {level === 'ALL' ? 'All' : level}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={onClearLogs}
            disabled={logs.length === 0}
            title="Clear all simulated kernel log messages"
            className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-slate-700/80 bg-slate-900 px-3 py-1.5 text-xs font-medium text-slate-300 whitespace-nowrap transition-colors hover:border-slate-600 hover:bg-slate-800 hover:text-white disabled:cursor-not-allowed disabled:opacity-45 focus-visible:outline-2 focus-visible:outline-emerald-400"
          >
            <Trash2 className="h-3.5 w-3.5 shrink-0" />
            <span>CLEAR LOGS</span>
          </button>
        </div>
      </div>

      {/* Terminal Output Viewport */}
      <div
        className="terminal-scroll mt-5 h-72 overflow-y-auto rounded-lg border border-slate-800 bg-[#060A13] p-4 font-mono text-xs leading-relaxed"
        role="log"
        aria-live="polite"
        aria-label="Simulated kernel log entries"
      >
        {filteredLogs.length === 0 ? (
          <div className="flex h-full flex-col items-center justify-center text-center text-slate-500">
            <p className="text-sm font-medium text-slate-400">
              {logs.length === 0
                ? 'Kernel log buffer cleared.'
                : `No ${filter} log entries recorded.`}
            </p>
            <p className="mt-1 text-xs text-slate-500">
              Use TURN ON, TURN OFF, Read Status, or RESET to emit new simulated kernel logs.
            </p>
          </div>
        ) : (
          <ul className="space-y-2">
            {filteredLogs.map((entry) => (
              <li
                key={entry.id}
                className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5 border-b border-slate-900/80 pb-1.5 last:border-b-0"
              >
                <span className="shrink-0 tabular-nums text-slate-500">
                  [{entry.timestamp}]
                </span>
                <span
                  className={`shrink-0 font-semibold ${
                    entry.level === 'WARN'
                      ? 'text-amber-400'
                      : entry.level === 'DEBUG'
                        ? 'text-sky-400'
                        : 'text-emerald-400'
                  }`}
                >
                  [{entry.level}]
                </span>
                <span className="shrink-0 text-slate-400">{entry.source}:</span>
                <span className="text-slate-200">{entry.message}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
