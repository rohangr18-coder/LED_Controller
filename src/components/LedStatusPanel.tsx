import {CheckCircle2, CircleOff} from 'lucide-react';
import type {DriverMetrics} from '../types/driver';

interface LedStatusPanelProps {
  metrics: DriverMetrics;
}

export function LedStatusPanel({metrics}: LedStatusPanelProps) {
  const isOn = metrics.ledState === 'ON';

  const statusRows = [
    {
      label: 'Current LED State',
      value: (
        <span
          className={`inline-flex items-center gap-1.5 font-mono font-semibold ${
            isOn ? 'text-emerald-400' : 'text-slate-300'
          }`}
        >
          {isOn ? (
            <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
          ) : (
            <CircleOff className="h-4 w-4 shrink-0 text-slate-400" />
          )}
          {metrics.ledState}
        </span>
      ),
    },
    {
      label: 'Current Command',
      value: (
        <span className="font-mono font-semibold tabular-nums text-white">
          {metrics.currentCommand}
        </span>
      ),
    },
    {
      label: 'Device Status',
      value: (
        <span className="font-medium text-emerald-300">
          {metrics.deviceStatus}
        </span>
      ),
    },
    {
      label: 'Driver Status',
      value: (
        <span className="font-medium text-emerald-300">
          {metrics.driverStatus}
        </span>
      ),
    },
    {
      label: 'Last Operation Timestamp',
      value: (
        <span className="font-mono tabular-nums text-slate-200">
          {metrics.lastOperationTimestamp}
        </span>
      ),
    },
  ];

  return (
    <section
      aria-labelledby="led-status-heading"
      className="flex w-full flex-col justify-between rounded-xl border border-slate-800/90 bg-[#0F172A]/90 p-6 sm:p-8"
    >
      <div>
        <div className="flex items-center justify-between gap-4">
          <div>
            <h2
              id="led-status-heading"
              className="font-display text-lg font-semibold tracking-tight text-white"
            >
              LED Status
            </h2>
            <p className="mt-1 text-sm text-slate-400">
              Live state telemetry from simulated <code className="font-mono text-slate-200">led_driver</code>
            </p>
          </div>
        </div>

        <dl className="mt-6 divide-y divide-slate-800/80 border-y border-slate-800/80">
          {statusRows.map((row) => (
            <div
              key={row.label}
              className="flex items-center justify-between gap-4 py-3.5 text-sm"
            >
              <dt className="text-slate-400">{row.label}</dt>
              <dd className="text-right">{row.value}</dd>
            </div>
          ))}
        </dl>
      </div>

      {/* Operation Counters */}
      <div className="mt-6 grid grid-cols-2 divide-x divide-slate-800/80 rounded-lg border border-slate-800/80 bg-[#0B1222]">
        <div className="p-4">
          <p className="text-xs font-medium text-slate-400">Total ON Operations</p>
          <p className="mt-1.5 font-mono text-3xl font-semibold tabular-nums text-emerald-400">
            {metrics.totalOnOperations}
          </p>
        </div>
        <div className="p-4">
          <p className="text-xs font-medium text-slate-400">Total OFF Operations</p>
          <p className="mt-1.5 font-mono text-3xl font-semibold tabular-nums text-slate-200">
            {metrics.totalOffOperations}
          </p>
        </div>
      </div>
    </section>
  );
}
