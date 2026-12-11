import {
  Activity,
  BookOpen,
  Cpu,
  GitBranch,
  HelpCircle,
  History,
  Power,
  Terminal,
  X,
} from 'lucide-react';
import type {ComponentType} from 'react';
import type {LedState, NavSectionId} from '../types/driver';

interface NavItem {
  id: NavSectionId;
  label: string;
  icon: ComponentType<{className?: string}>;
}

const NAV_ITEMS: NavItem[] = [
  {id: 'control-panel', label: 'Control & Status', icon: Power},
  {id: 'driver-simulation', label: 'Driver Simulation', icon: Cpu},
  {id: 'kernel-logs', label: 'Kernel Console', icon: Terminal},
  {id: 'command-history', label: 'Command History', icon: History},
  {id: 'how-it-works', label: 'How It Works', icon: GitBranch},
  {id: 'about-project', label: 'About Project', icon: BookOpen},
  {id: 'help-guide', label: 'Help & Guide', icon: HelpCircle},
];

interface SidebarProps {
  activeSection: NavSectionId;
  onNavigate: (sectionId: NavSectionId) => void;
  ledState: LedState;
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

export function Sidebar({
  activeSection,
  onNavigate,
  ledState,
  mobileOpen,
  onCloseMobile,
}: SidebarProps) {
  const handleSelect = (id: NavSectionId) => {
    onNavigate(id);
    onCloseMobile();
  };

  const navContent = (
    <div className="flex h-full flex-col justify-between bg-white text-slate-700">
      <div>
        <div className="flex items-center justify-between border-b border-slate-200 px-5 py-5">
          <div className="flex items-center gap-3 min-w-0">
            <div
              className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border transition-colors duration-200 ${
                ledState === 'ON'
                  ? 'border-emerald-200 bg-emerald-50 text-emerald-600'
                  : 'border-slate-200 bg-slate-100 text-slate-500'
              }`}
              aria-hidden="true"
            >
              <Activity className="h-4 w-4" />
            </div>
            <div className="min-w-0">
              <p className="truncate font-display text-sm font-semibold tracking-tight text-slate-900">
                Linux LED Controller
              </p>
              <p className="truncate font-mono text-xs text-slate-500">
                /dev/virtual_led
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onCloseMobile}
            className="flex h-10 w-10 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-emerald-600 lg:hidden"
            aria-label="Close navigation menu"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav aria-label="Dashboard sections" className="px-3 py-5">
          <p className="px-3 pb-2 text-xs font-medium text-slate-400">
            Workspace
          </p>
          <ul className="space-y-1">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const isActive = activeSection === item.id;
              return (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => handleSelect(item.id)}
                    className={`group flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm font-medium whitespace-nowrap transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-emerald-600 ${
                      isActive
                        ? 'bg-emerald-50 text-emerald-700'
                        : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                    }`}
                    aria-current={isActive ? 'page' : undefined}
                  >
                    <Icon
                      className={`h-4 w-4 shrink-0 transition-colors ${
                        isActive
                          ? 'text-emerald-600'
                          : 'text-slate-400 group-hover:text-slate-600'
                      }`}
                    />
                    <span className="truncate">{item.label}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>

      <div className="border-t border-slate-200 px-5 py-4 text-xs text-slate-500">
        <div className="flex items-center justify-between py-1">
          <span>Driver Module</span>
          <span className="font-mono font-medium text-slate-900">led_driver</span>
        </div>
        <div className="flex items-center justify-between py-1">
          <span>LED State</span>
          <span
            className={`font-mono font-semibold ${
              ledState === 'ON' ? 'text-emerald-600' : 'text-slate-700'
            }`}
          >
            {ledState} ({ledState === 'ON' ? '1' : '0'})
          </span>
        </div>
        <p className="mt-2 border-t border-slate-200 pt-2 text-[11px] leading-relaxed text-slate-500">
          Browser-only educational simulation. No hardware GPIO or kernel module loaded.
        </p>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Fixed Sidebar */}
      <aside className="hidden lg:fixed lg:inset-y-0 lg:left-0 lg:z-30 lg:block lg:w-64 lg:border-r lg:border-slate-200">
        {navContent}
      </aside>

      {/* Mobile Drawer Overlay */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true" aria-label="Navigation menu">
          <div
            className="fixed inset-0 bg-slate-900/35 backdrop-blur-xs"
            onClick={onCloseMobile}
          />
          <div className="fixed inset-y-0 left-0 w-72 max-w-[85vw] border-r border-slate-200 shadow-2xl">
            {navContent}
          </div>
        </div>
      )}
    </>
  );
}
