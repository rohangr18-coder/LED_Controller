import {useCallback, useEffect, useRef, useState} from 'react';
import {AboutProjectSection} from './components/AboutProjectSection';
import {CommandHistoryTable} from './components/CommandHistoryTable';
import {DriverSimulationFlow} from './components/DriverSimulationFlow';
import {Header} from './components/Header';
import {HelpInstructionsSection} from './components/HelpInstructionsSection';
import {HowItWorksDiagram} from './components/HowItWorksDiagram';
import {KernelLogConsole} from './components/KernelLogConsole';
import {LedControlPanel} from './components/LedControlPanel';
import {LedStatusPanel} from './components/LedStatusPanel';
import {Sidebar} from './components/Sidebar';
import {ToastNotification} from './components/ToastNotification';
import type {
  BinaryCommand,
  CommandHistoryEntry,
  DriverMetrics,
  KernelLogEntry,
  LedState,
  LogLevel,
  NavSectionId,
  PipelineStage,
  ToastMessage,
} from './types/driver';

function formatTimestamp(date: Date = new Date()): string {
  const pad = (value: number, digits = 2) =>
    String(value).padStart(digits, '0');
  return `${pad(date.getHours())}:${pad(date.getMinutes())}:${pad(
    date.getSeconds(),
  )}.${pad(date.getMilliseconds(), 3)}`;
}

function createId(): string {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

function buildInitialLogs(): KernelLogEntry[] {
  const now = new Date();
  const t1 = formatTimestamp(new Date(now.getTime() - 120));
  const t2 = formatTimestamp(new Date(now.getTime() - 60));
  const t3 = formatTimestamp(now);

  return [
    {
      id: createId(),
      timestamp: t1,
      level: 'INFO',
      source: 'led_driver',
      message: 'Virtual LED driver initialized (Simulated).',
    },
    {
      id: createId(),
      timestamp: t2,
      level: 'INFO',
      source: 'vfs',
      message: 'Device /dev/virtual_led registered as character device (Simulated).',
    },
    {
      id: createId(),
      timestamp: t3,
      level: 'INFO',
      source: 'led_driver',
      message: 'Initial virtual LED state set to OFF (0) (Simulated).',
    },
  ];
}

export default function App() {
  const [ledState, setLedState] = useState<LedState>('OFF');
  const [currentCommand, setCurrentCommand] = useState<BinaryCommand>('0');
  const [lastOperationTimestamp, setLastOperationTimestamp] = useState<string>(
    () => formatTimestamp(),
  );
  const [totalOnOperations, setTotalOnOperations] = useState<number>(0);
  const [totalOffOperations, setTotalOffOperations] = useState<number>(0);

  const [logs, setLogs] = useState<KernelLogEntry[]>(() => buildInitialLogs());
  const [history, setHistory] = useState<CommandHistoryEntry[]>([]);
  const [serialCounter, setSerialCounter] = useState<number>(1);

  const [activeStage, setActiveStage] = useState<PipelineStage>('idle');
  const [lastSyscallLabel, setLastSyscallLabel] = useState<string>(
    'write(fd, "0", 1)',
  );

  const [activeSection, setActiveSection] =
    useState<NavSectionId>('control-panel');
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);
  const [toast, setToast] = useState<ToastMessage | null>(null);

  const pipelineTimersRef = useRef<number[]>([]);
  const toastTimerRef = useRef<number | null>(null);

  const clearPipelineTimers = useCallback(() => {
    pipelineTimersRef.current.forEach((timerId) => window.clearTimeout(timerId));
    pipelineTimersRef.current = [];
  }, []);

  const showToast = useCallback(
    (title: string, detail: string, variant: ToastMessage['variant']) => {
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
      setToast({id: createId(), title, detail, variant});
      toastTimerRef.current = window.setTimeout(() => {
        setToast(null);
        toastTimerRef.current = null;
      }, 3200);
    },
    [],
  );

  const triggerPipelineTrace = useCallback(
    (stages: PipelineStage[]) => {
      clearPipelineTimers();
      stages.forEach((stage, index) => {
        const timerId = window.setTimeout(() => {
          setActiveStage(stage);
        }, index * 140);
        pipelineTimersRef.current.push(timerId);
      });
      const resetTimer = window.setTimeout(() => {
        setActiveStage('idle');
      }, stages.length * 140 + 450);
      pipelineTimersRef.current.push(resetTimer);
    },
    [clearPipelineTimers],
  );

  useEffect(() => {
    return () => {
      clearPipelineTimers();
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, [clearPipelineTimers]);

  // Close mobile menu on Escape key
  useEffect(() => {
    if (!mobileMenuOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen]);

  // Observe sections to keep sidebar highlight synced during scrolling
  useEffect(() => {
    const sectionIds: NavSectionId[] = [
      'control-panel',
      'driver-simulation',
      'kernel-logs',
      'command-history',
      'how-it-works',
      'about-project',
      'help-guide',
    ];

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveSection(visible[0].target.id as NavSectionId);
        }
      },
      {
        rootMargin: '-20% 0px -60% 0px',
        threshold: [0.1, 0.35, 0.6],
      },
    );

    sectionIds.forEach((id) => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  const appendLogs = useCallback(
    (entries: Array<{level: LogLevel; source: string; message: string}>) => {
      const baseTime = new Date();
      const created: KernelLogEntry[] = entries.map((item, idx) => ({
        id: createId(),
        timestamp: formatTimestamp(new Date(baseTime.getTime() + idx)),
        level: item.level,
        source: item.source,
        message: item.message,
      }));
      setLogs((prev) => [...prev, ...created]);
    },
    [],
  );

  const recordHistory = useCallback(
    (
      command: string,
      binaryValue: string,
      previousState: LedState,
      newState: LedState,
      timestamp: string,
      result: string,
    ) => {
      setHistory((prev) => [
        {
          id: createId(),
          serial: serialCounter,
          command,
          binaryValue,
          previousState,
          newState,
          timestamp,
          result,
        },
        ...prev,
      ]);
      setSerialCounter((prev) => prev + 1);
    },
    [serialCounter],
  );

  const handleTurnOn = useCallback(() => {
    const timestamp = formatTimestamp();
    const previousState = ledState;
    const alreadyOn = previousState === 'ON';

    setLedState('ON');
    setCurrentCommand('1');
    setLastOperationTimestamp(timestamp);
    setLastSyscallLabel('write(fd, "1", 1)');

    if (!alreadyOn) {
      setTotalOnOperations((prev) => prev + 1);
    }

    triggerPipelineTrace(['user_app', 'syscall', 'driver', 'virtual_led']);

    appendLogs([
      {
        level: 'INFO',
        source: 'syscall',
        message: 'Simulated write("1") to /dev/virtual_led received.',
      },
      {
        level: 'INFO',
        source: 'led_driver',
        message: alreadyOn
          ? 'LED is already ON — state remains ON (1) (Simulated).'
          : 'LED turned ON (Simulated).',
      },
    ]);

    recordHistory(
      'TURN ON',
      '1',
      previousState,
      'ON',
      timestamp,
      alreadyOn ? 'Acknowledged (Already ON)' : 'Success · LED Activated',
    );

    showToast(
      alreadyOn ? 'LED is already ON' : 'Virtual LED turned ON',
      'Simulated write("1") -> /dev/virtual_led',
      'success',
    );
  }, [appendLogs, ledState, recordHistory, showToast, triggerPipelineTrace]);

  const handleTurnOff = useCallback(() => {
    const timestamp = formatTimestamp();
    const previousState = ledState;
    const alreadyOff = previousState === 'OFF';

    setLedState('OFF');
    setCurrentCommand('0');
    setLastOperationTimestamp(timestamp);
    setLastSyscallLabel('write(fd, "0", 1)');

    if (!alreadyOff) {
      setTotalOffOperations((prev) => prev + 1);
    }

    triggerPipelineTrace(['user_app', 'syscall', 'driver', 'virtual_led']);

    appendLogs([
      {
        level: 'INFO',
        source: 'syscall',
        message: 'Simulated write("0") to /dev/virtual_led received.',
      },
      {
        level: 'INFO',
        source: 'led_driver',
        message: alreadyOff
          ? 'LED is already OFF — state remains OFF (0) (Simulated).'
          : 'LED turned OFF (Simulated).',
      },
    ]);

    recordHistory(
      'TURN OFF',
      '0',
      previousState,
      'OFF',
      timestamp,
      alreadyOff ? 'Acknowledged (Already OFF)' : 'Success · LED Deactivated',
    );

    showToast(
      alreadyOff ? 'LED is already OFF' : 'Virtual LED turned OFF',
      'Simulated write("0") -> /dev/virtual_led',
      'neutral',
    );
  }, [appendLogs, ledState, recordHistory, showToast, triggerPipelineTrace]);

  const handleReadStatus = useCallback(() => {
    const timestamp = formatTimestamp();
    const binaryValue: BinaryCommand = ledState === 'ON' ? '1' : '0';

    setLastOperationTimestamp(timestamp);
    setLastSyscallLabel('read(fd, buf, 1)');

    triggerPipelineTrace(['user_app', 'syscall', 'driver', 'read_back']);

    appendLogs([
      {
        level: 'INFO',
        source: 'syscall',
        message: 'LED status requested via simulated read() on /dev/virtual_led.',
      },
      {
        level: 'INFO',
        source: 'led_driver',
        message: `copy_to_user() returned "${binaryValue}" (${ledState}) (Simulated).`,
      },
    ]);

    recordHistory(
      'READ STATUS',
      binaryValue,
      ledState,
      ledState,
      timestamp,
      `Returned ${ledState} (${binaryValue})`,
    );

    showToast(
      `Read Status: LED is ${ledState}`,
      `Simulated read() returned "${binaryValue}"`,
      'neutral',
    );
  }, [appendLogs, ledState, recordHistory, showToast, triggerPipelineTrace]);

  const handleReset = useCallback(() => {
    const timestamp = formatTimestamp();
    const previousState = ledState;

    setLedState('OFF');
    setCurrentCommand('0');
    setLastOperationTimestamp(timestamp);
    setLastSyscallLabel('ioctl(fd, LED_RESET)');

    triggerPipelineTrace(['user_app', 'syscall', 'driver', 'virtual_led']);

    appendLogs([
      {
        level: 'WARN',
        source: 'led_driver',
        message: 'Reset requested — restoring initial virtual LED OFF (0) state (Simulated).',
      },
    ]);

    recordHistory(
      'RESET',
      '0',
      previousState,
      'OFF',
      timestamp,
      'Reset to Initial OFF State',
    );

    showToast(
      'Driver state reset to OFF',
      'Simulated /dev/virtual_led restored to default 0',
      'warning',
    );
  }, [appendLogs, ledState, recordHistory, showToast, triggerPipelineTrace]);

  const handleClearLogs = useCallback(() => {
    setLogs([]);
    showToast(
      'Kernel log console cleared',
      'Simulated dmesg buffer emptied independently',
      'neutral',
    );
  }, [showToast]);

  const handleClearHistory = useCallback(() => {
    setHistory([]);
    setSerialCounter(1);
    showToast(
      'Command history cleared',
      'Audit table emptied independently',
      'neutral',
    );
  }, [showToast]);

  const handleNavigate = useCallback((sectionId: NavSectionId) => {
    setActiveSection(sectionId);
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({behavior: 'smooth', block: 'start'});
    }
  }, []);

  const metrics: DriverMetrics = {
    ledState,
    currentCommand,
    deviceStatus: 'Connected (Simulated)',
    driverStatus: 'Loaded (Simulated)',
    lastOperationTimestamp,
    totalOnOperations,
    totalOffOperations,
  };

  return (
    <div className="min-h-screen bg-[#080D1A] text-slate-100">
      <Sidebar
        activeSection={activeSection}
        onNavigate={handleNavigate}
        ledState={ledState}
        mobileOpen={mobileMenuOpen}
        onCloseMobile={() => setMobileMenuOpen(false)}
      />

      <div className="lg:pl-64">
        <Header
          ledState={ledState}
          onOpenMobileMenu={() => setMobileMenuOpen(true)}
        />

        <main className="mx-auto max-w-7xl space-y-8 px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
          {/* 1 & 2. LED Control Panel + LED Status */}
          <div
            id="control-panel"
            className="scroll-mt-24 grid grid-cols-1 gap-6 xl:grid-cols-12 xl:items-stretch"
          >
            <div className="xl:col-span-7">
              <LedControlPanel
                ledState={ledState}
                onTurnOn={handleTurnOn}
                onTurnOff={handleTurnOff}
                onReset={handleReset}
                onReadStatus={handleReadStatus}
              />
            </div>
            <div className="flex xl:col-span-5">
              <LedStatusPanel metrics={metrics} />
            </div>
          </div>

          {/* 3. Linux Device Driver Simulation */}
          <div id="driver-simulation" className="scroll-mt-24">
            <DriverSimulationFlow
              ledState={ledState}
              activeStage={activeStage}
              lastSyscallLabel={lastSyscallLabel}
            />
          </div>

          {/* 4. Kernel Log Console */}
          <div id="kernel-logs" className="scroll-mt-24">
            <KernelLogConsole logs={logs} onClearLogs={handleClearLogs} />
          </div>

          {/* 5. Command History */}
          <div id="command-history" className="scroll-mt-24">
            <CommandHistoryTable
              history={history}
              onClearHistory={handleClearHistory}
            />
          </div>

          {/* 7. How It Works Diagram */}
          <div id="how-it-works" className="scroll-mt-24">
            <HowItWorksDiagram ledState={ledState} />
          </div>

          {/* 6. About Project */}
          <div id="about-project" className="scroll-mt-24">
            <AboutProjectSection />
          </div>

          {/* 8. Help and Instructions */}
          <div id="help-guide" className="scroll-mt-24">
            <HelpInstructionsSection />
          </div>
        </main>

        <footer className="border-t border-slate-800/80 px-4 py-6 text-center text-xs text-slate-500 sm:px-6 lg:px-8">
          Linux LED Controller · Operating Systems Mini Project · Browser-Based Educational Simulation
        </footer>
      </div>

      <ToastNotification toast={toast} onDismiss={() => setToast(null)} />
    </div>
  );
}
