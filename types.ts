
export type PersonaType = 'FINANCE' | 'SYSADMIN' | 'INTERN' | 'EXECUTIVE';

export interface Persona {
  id: PersonaType;
  name: string;
  role: string;
  bio: string;
  metadata: {
    lastLogin: string;
    department: string;
    clearance: string;
  };
}

export interface Artifact {
  id: string;
  type: 'email' | 'history' | 'credential';
  title: string;
  content: string;
  timestamp: string;
}

export interface BaitFile {
  id: string;
  name: string;
  type: 'folder' | 'file';
  content?: string;
  children?: BaitFile[];
  deployed: boolean;
  trapTriggered?: boolean;
}

export interface TrapEvent {
  id: string;
  timestamp: string;
  intruderIp: string;
  action: string;
  status: 'CONTAINED' | 'MONITORING' | 'RE-ROUTING';
  severity: 'low' | 'medium' | 'high';
  honeypotId?: string;
}

export interface SandboxTelemetry {
  id: string;
  syscall: string;
  realTarget: string;
  spoofedResponse: string;
  timestamp: string;
}

export interface AlertNotification {
  id: string;
  title: string;
  message: string;
  timestamp: string;
  type: 'TRAP_TRIGGERED' | 'SYSTEM_ILLUSION' | 'INTRUSION_DETECTED';
  metadata?: any;
}

export interface NotificationSettings {
  desktop: boolean;
  email: boolean;
  webhook: boolean;
  webhookUrl?: string;
}
