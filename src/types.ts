export type Role = 'Admin' | 'QC' | 'User';

export interface AppUser {
  id: string;
  username: string;
  password?: string;
  name: string;
  role: Role;
  email: string;
}

export interface Project {
  id: string;
  name: string;
  description: string;
  type: 'Video Collection' | 'Transcription';
  startDate: string;
  endDate: string;
}

export interface Video {
  id: string;
  projectId: string;
  date: string;
  userName: string;
  userId: string;
  videoCategory: 'Kitchen' | 'Outdoor' | 'Bedroom' | 'Livingroom';
  videoLink: string;
  deviceName: string;
  originalTimestamp: string;
  timestamps: string;
  fps: number;
  videoQuality: string;
  videoType: string;
  videoCount: number;
  status: 'Pending' | 'Approved' | 'Rejected';
  remarks: string;
}
