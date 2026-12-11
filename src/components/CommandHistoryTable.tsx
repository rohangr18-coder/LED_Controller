import {History, Trash2} from 'lucide-react';
import type {CommandHistoryEntry} from '../types/driver';

interface CommandHistoryTableProps {
  history: CommandHistoryEntry[];
  onClearHistory: () => void;
}

export function CommandHistoryTable({
  history,
  onClearHistory,
}: CommandHistoryTableProps) {
  return (
    <section
      aria-labelledby="command-history-heading"
      className="rounded-xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8"
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="flex items-center gap-2">
            <History className="h-4 w-4 text-emerald-600" aria-hidden="true" />
            <h2
              id="command-history-heading"
              className="font-display text-lg font-semibold tracking-tight text-slate-900"
            >
              Command History
            </h2>
          </div>
          <p className="mt-1 text-sm text-slate-600">
            Audit log of simulated commands sent to <code className="font-mono font-medium text-slate-900">/dev/virtual_led</code>
          </p>
        </div>

        <button
          type="button"
          onClick={onClearHistory}
          disabled={history.length === 0}
          title="Clear all command history records"
          className="inline-flex min-h-[36px] items-center gap-1.5 self-start rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-700 whitespace-nowrap transition-colors hover:border-slate-300 hover:bg-slate-100 hover:text-slate-900 disabled:cursor-not-allowed disabled:opacity-45 focus-visible:outline-2 focus-visible:outline-emerald-600 sm:self-auto"
        >
          <Trash2 className="h-3.5 w-3.5 shrink-0" />
          <span>Clear History</span>
        </button>
      </div>

      <div className="terminal-scroll mt-5 overflow-x-auto rounded-lg border border-slate-200 bg-white">
        {history.length === 0 ? (
          <div className="px-6 py-12 text-center">
            <p className="text-sm font-medium text-slate-700">
              No commands recorded yet.
            </p>
            <p className="mt-1 text-xs text-slate-500">
              Click TURN ON, TURN OFF, Read Status, or RESET above to log simulated driver operations.
            </p>
          </div>
        ) : (
          <table className="w-full min-w-[680px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-xs font-medium text-slate-600">
                <th scope="col" className="px-4 py-3 font-medium">
                  Serial No.
                </th>
                <th scope="col" className="px-4 py-3 font-medium">
                  Command
                </th>
                <th scope="col" className="px-4 py-3 font-medium">
                  Previous LED State
                </th>
                <th scope="col" className="px-4 py-3 font-medium">
                  New LED State
                </th>
                <th scope="col" className="px-4 py-3 font-medium">
                  Timestamp
                </th>
                <th scope="col" className="px-4 py-3 font-medium">
                  Result
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {history.map((row) => (
                <tr
                  key={row.id}
                  className="transition-colors hover:bg-slate-50"
                >
                  <td className="px-4 py-3 font-mono text-xs tabular-nums text-slate-500">
                    #{row.serial}
                  </td>
                  <td className="px-4 py-3 font-mono text-xs font-medium text-slate-900">
                    {row.command}{' '}
                    <span className="text-slate-500">({row.binaryValue})</span>
                  </td>
                  <td className="px-4 py-3 font-mono text-xs text-slate-600">
                    {row.previousState}
                  </td>
                  <td
                    className={`px-4 py-3 font-mono text-xs font-semibold ${
                      row.newState === 'ON' ? 'text-emerald-600' : 'text-slate-700'
                    }`}
                  >
                    {row.newState}
                  </td>
                  <td className="px-4 py-3 font-mono text-xs tabular-nums text-slate-500">
                    {row.timestamp}
                  </td>
                  <td className="px-4 py-3 text-xs text-slate-700">
                    {row.result}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </section>
  );
}
