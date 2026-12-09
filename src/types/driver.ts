export type LedState = 'ON' | 'OFF';

export type BinaryCommand = '1' | '0';

export type DriverOperationType = 'TURN_ON' | 'TURN_OFF' | 'READ_STATUS' | 'RESET';

export type LogLevel = 'INFO' | 'WARN' | 'DEBUG';

export type PipelineStage =
  | 'idle'
  | 'user_app'
  | 'syscall'
  | 'driver'
  | 'virtual_led'
  | 'read_back';

export type NavSectionId =
  | 'control-panel'
  | 'driver-simulation'
  | 'kernel-logs'
  | 'command-history'
  | 'how-it-works'
  | 'about-project'
  | 'help-guide';

export interface KernelLogEntry {
  id: string;
  timestamp: string;
  level: LogLevel;
  source: string;
  message: string;
}

export interface CommandHistoryEntry {
  id: string;
  serial: number;
  command: string;
  binaryValue: string;
  previousState: LedState;
  newState: LedState;
  timestamp: string;
  result: string;
}

export interface ToastMessage {
  id: string;
  title: string;
  detail: string;
  variant: 'success' | 'neutral' | 'warning';
}

export interface DriverMetrics {
  ledState: LedState;
  currentCommand: BinaryCommand;
  deviceStatus: string;
  driverStatus: string;
  lastOperationTimestamp: string;
  totalOnOperations: number;
  totalOffOperations: number;
}
