
import React from 'react';
import { Shield, Lock, Terminal, User, FileText, Activity } from 'lucide-react';
import { Persona } from './types';

export const PERSONAS: Persona[] = [
  {
    id: 'FINANCE',
    name: 'Sarah Chen',
    role: 'Senior Finance Officer',
    bio: 'Responsible for quarterly tax filings and payroll distribution.',
    metadata: {
      lastLogin: '2025-05-14T08:30:00Z',
      department: 'Corporate Finance',
      clearance: 'L3-Restricted'
    }
  },
  {
    id: 'SYSADMIN',
    name: 'Marcus Thorne',
    role: 'System Administrator',
    bio: 'Infrastructure lead with root access across all core servers.',
    metadata: {
      lastLogin: '2025-05-15T02:15:00Z',
      department: 'DevOps & Security',
      clearance: 'L5-Supreme'
    }
  },
  {
    id: 'INTERN',
    name: 'Bobby Tables',
    role: 'Summer Intern',
    bio: 'Assisting with documentation and general support tasks.',
    metadata: {
      lastLogin: '2025-05-15T10:00:00Z',
      department: 'General Support',
      clearance: 'L1-Guest'
    }
  },
  {
    id: 'EXECUTIVE',
    name: 'Eleanor Vance',
    role: 'Chief Operations Officer',
    bio: 'Oversees high-level strategic partnerships and global expansion.',
    metadata: {
      lastLogin: '2025-05-15T11:45:00Z',
      department: 'Executive Suite',
      clearance: 'L6-Omniscience'
    }
  }
];

export const TRAP_TEMPLATES = [
  { name: 'Financials_Q4_Internal.xlsx', type: 'file', category: 'FINANCE' },
  { name: 'Payroll_Draft_2025.csv', type: 'file', category: 'FINANCE' },
  { name: 'Root_Access_Keys.pem', type: 'file', category: 'SYSADMIN' },
  { name: 'Network_Topology_Confidential.vsdx', type: 'file', category: 'SYSADMIN' },
  { name: 'VPN_Credentials_Backup.txt', type: 'file', category: 'SYSADMIN' },
  { name: 'M&A_Strategy_Alpha.pdf', type: 'file', category: 'EXECUTIVE' },
  { name: 'Board_Meeting_Minutes_Private.docx', type: 'file', category: 'EXECUTIVE' },
  { name: 'Intern_Task_List.md', type: 'file', category: 'INTERN' }
];

export const NAV_ITEMS = [
  { id: 'bait', label: 'Bait Deployment', icon: <FileText size={20} /> },
  { id: 'illusion', label: 'Illusion Playback', icon: <Terminal size={20} /> },
  { id: 'tracker', label: 'Trap Tracker', icon: <Activity size={20} /> },
  { id: 'persona', label: 'Persona Spoofing', icon: <User size={20} /> },
  { id: 'loop', label: 'Loki\'s Loop', icon: <Lock size={20} /> }
];
