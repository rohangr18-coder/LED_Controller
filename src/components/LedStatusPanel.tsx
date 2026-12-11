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
            isOn ? 'text-emerald-600' : 'text-slate-700'
          }`}
        >
          {isOn ? (
            <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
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
        <span className="font-mono font-semibold tabular-nums text-slate-900">
          {metrics.currentCommand}
        </span>
      ),
    },
    {
      label: 'Device Status',
      value: (
        <span className="font-medium text-emerald-700">
          {metrics.deviceStatus}
        </span>
      ),
    },
    {
      label: 'Driver Status',
      value: (
        <span className="font-medium text-emerald-700">
          {metrics.driverStatus}
        </span>
      ),
    },
    {
      label: 'Last Operation Timestamp',
      value: (
        <span className="font-mono tabular-nums text-slate-800">
          {metrics.lastOperationTimestamp}
        </span>
      ),
    },
  ];

  return (
    <section
      aria-labelledby="led-status-heading"
      className="flex w-full flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8"
    >
      <div>
        <div className="flex items-center justify-between gap-4">
          <div>
            <h2
              id="led-status-heading"
              className="font-display text-lg font-semibold tracking-tight text-slate-900"
            >
              LED Status
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Live state telemetry from simulated <code className="font-mono font-medium text-slate-900">led_driver</code>
            </p>
          </div>
        </div>

        <dl className="mt-6 divide-y divide-slate-200 border-y border-slate-200">
          {statusRows.map((row) => (
            <div
              key={row.label}
              className="flex items-center justify-between gap-4 py-3.5 text-sm"
            >
              <dt className="text-slate-600">{row.label}</dt>
              <dd className="text-right">{row.value}</dd>
            </div>
          ))}
        </dl>
      </div>

      {/* Operation Counters */}
      <div className="mt-6 grid grid-cols-2 divide-x divide-slate-200 rounded-lg border border-slate-200 bg-slate-50">
        <div className="p-4">
          <p className="text-xs font-medium text-slate-600">Total ON Operations</p>
          <p className="mt-1.5 font-mono text-3xl font-semibold tabular-nums text-emerald-600">
            {metrics.totalOnOperations}
          </p>
        </div>
        <div className="p-4">
          <p className="text-xs font-medium text-slate-600">Total OFF Operations</p>
          <p className="mt-1.5 font-mono text-3xl font-semibold tabular-nums text-slate-900">
            {metrics.totalOffOperations}
          </p>
        </div>
      </div>
    </section>
  );
}
