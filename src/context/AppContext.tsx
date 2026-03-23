import React, { createContext, useContext, useState, ReactNode } from 'react';
import { AppUser, Project, Video } from '../types';

interface AppContextType {
  currentUser: AppUser | null;
  users: AppUser[];
  projects: Project[];
  videos: Video[];
  login: (username: string, password?: string) => boolean;
  logout: () => void;
  addProject: (project: Omit<Project, 'id'>) => void;
  addUser: (user: Omit<AppUser, 'id'>) => void;
  addVideo: (video: Omit<Video, 'id' | 'status' | 'remarks' | 'date' | 'userName' | 'userId'>) => void;
  updateVideoStatus: (videoId: string, status: Video['status'], remarks: string) => void;
}

const defaultUsers: AppUser[] = [
  { id: '1', username: 'admin', password: 'password', name: 'Admin User', role: 'Admin', email: 'admin@example.com' },
  { id: '2', username: 'qc', password: 'password', name: 'QC User', role: 'QC', email: 'qc@example.com' },
  { id: '3', username: 'user', password: 'password', name: 'Regular User', role: 'User', email: 'user@example.com' },
];

const defaultProjects: Project[] = [
  {
    id: '1',
    name: 'Home Video Collection',
    description: 'Collect videos of home environments.',
    type: 'Video Collection',
    startDate: '2026-03-01',
    endDate: '2026-04-01',
  },
];

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider = ({ children }: { children: ReactNode }) => {
  const [currentUser, setCurrentUser] = useState<AppUser | null>(null);
  const [users, setUsers] = useState<AppUser[]>(defaultUsers);
  const [projects, setProjects] = useState<Project[]>(defaultProjects);
  const [videos, setVideos] = useState<Video[]>([]);

  const login = (username: string, password?: string) => {
    const user = users.find((u) => u.username === username && u.password === password);
    if (user) {
      setCurrentUser(user);
      return true;
    }
    return false;
  };

  const logout = () => setCurrentUser(null);

  const addProject = (project: Omit<Project, 'id'>) => {
    setProjects([...projects, { ...project, id: Date.now().toString() }]);
  };

  const addUser = (user: Omit<AppUser, 'id'>) => {
    setUsers([...users, { ...user, id: Date.now().toString() }]);
  };

  const addVideo = (videoData: Omit<Video, 'id' | 'status' | 'remarks' | 'date' | 'userName' | 'userId'>) => {
    if (!currentUser) return;
    const newVideo: Video = {
      ...videoData,
      id: Date.now().toString(),
      status: 'Pending',
      remarks: '',
      date: new Date().toISOString().split('T')[0],
      userName: currentUser.name,
      userId: currentUser.id,
    };
    setVideos([...videos, newVideo]);
  };

  const updateVideoStatus = (videoId: string, status: Video['status'], remarks: string) => {
    setVideos(videos.map((v) => (v.id === videoId ? { ...v, status, remarks } : v)));
  };

  return (
    <AppContext.Provider
      value={{
        currentUser,
        users,
        projects,
        videos,
        login,
        logout,
        addProject,
        addUser,
        addVideo,
        updateVideoStatus,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useAppContext must be used within AppProvider');
  return context;
};
