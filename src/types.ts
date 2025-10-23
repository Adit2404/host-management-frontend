/**
 * Core domain types for the Host Management application
 */

export interface Host {
  id: string;
  ip_address: string;
  names: string[];
  roles: string[];
  protocols: string[];
  os: string | null;
  createdAt: string;
  consolidated: boolean;
  sourceRecordIds: string[];
}

export interface HostGroup {
  groupId: string;
  primaryHost: Host;
  similarHosts: Host[];
  totalRecords: number;
  consolidated: boolean;
  similarityScore?: number;
}

export interface MergeRequest {
  hostIds: string[];
}

export interface ApiError {
  message: string;
  status: number;
}