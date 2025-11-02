import React from 'react';
import type { TeamMember } from '../../types';
import { MOCK_POSTS } from '../../constants';
import { PlusSquareIcon, ImageIcon, BellIcon, MailIcon, SettingsIcon, LogoutIcon } from '../IconComponents';

const MediaTeamDashboard: React.FC<{ user: TeamMember, onLogout: () => void }> = ({ user, onLogout }) => {
    const mediaPosts = MOCK_POSTS.slice(0, 8); // Example posts
  return (
    <div className="flex h-screen w-screen bg-background">
      <nav className="w-20 lg:w-64 h-full bg-surface border-r border-border flex flex-col flex-shrink-0">
        <div className="p-4 lg:p-6 border-b border-border">
          <a href="#" className="text-2xl lg:text-3xl font-bold text-text-primary">M<span className="hidden lg:inline">edia</span><span className="text-primary">.</span></a>
        </div>
        <div className="px-2 lg:px-4 py-6 flex-grow">
          <button className="w-full mb-4 flex items-center justify-center px-3 py-3 text-sm font-medium text-white bg-primary rounded-lg hover:opacity-90">
              <PlusSquareIcon className="w-5 h-5 lg:mr-2" />
              <span className="hidden lg:inline">Upload</span>
          </button>
          <ul className="space-y-2">
            <li><button className="w-full flex items-center justify-center lg:justify-start px-3 py-2.5 text-sm font-semibold rounded-md bg-primary/10 text-primary"><ImageIcon className="w-5 h-5 lg:mr-3" /><span className="hidden lg:inline">My Posts</span></button></li>
            <li><button className="w-full flex items-center justify-center lg:justify-start px-3 py-2.5 text-sm font-semibold rounded-md text-text-secondary hover:bg-background"><BellIcon className="w-5 h-5 lg:mr-3" /><span className="hidden lg:inline">Notifications</span></button></li>
            <li><button className="w-full flex items-center justify-center lg:justify-start px-3 py-2.5 text-sm font-semibold rounded-md text-text-secondary hover:bg-background"><MailIcon className="w-5 h-5 lg:mr-3" /><span className="hidden lg:inline">Messages</span></button></li>
          </ul>
        </div>
        <div className="p-2 lg:p-4 border-t border-border">
          <div className="flex items-center justify-center lg:justify-start">
              <img src={user.avatarUrl} alt={user.name} className="w-10 h-10 rounded-full object-cover" />
              <div className="hidden lg:block ml-3 flex-grow min-w-0">
                  <p className="text-sm font-semibold text-text-primary truncate">{user.name}</p>
                  <p className="text-xs text-text-secondary truncate">{user.teamType}</p>
              </div>
              <button onClick={onLogout} className="hidden lg:block ml-2 text-text-secondary hover:text-danger flex-shrink-0"><LogoutIcon className="w-5 h-5"/></button>
          </div>
        </div>
      </nav>
      <main className="flex-1 h-screen overflow-y-auto p-4 md:p-8">
        <header className="flex justify-between items-center mb-8">
            <div>
                <h1 className="text-3xl font-bold text-text-primary">Media Dashboard</h1>
                <p className="text-text-secondary mt-1">Event: Amalthea '24</p>
            </div>
        </header>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="bg-surface p-4 rounded-lg border border-border"><p className="text-sm text-text-secondary">Total Posts</p><p className="text-2xl font-bold text-text-primary">145</p></div>
            <div className="bg-surface p-4 rounded-lg border border-border"><p className="text-sm text-text-secondary">Total Likes</p><p className="text-2xl font-bold text-text-primary">12.3k</p></div>
            <div className="bg-surface p-4 rounded-lg border border-border"><p className="text-sm text-text-secondary">Engagement</p><p className="text-2xl font-bold text-text-primary">5.8%</p></div>
        </div>
        <div className="bg-surface p-6 rounded-lg border border-border">
            <h2 className="text-xl font-bold text-text-primary mb-4">Recent Posts</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {mediaPosts.map(post => (
                    <div key={post.id} className="relative aspect-square group cursor-pointer overflow-hidden rounded-md">
                        <img src={post.imageUrl} alt={post.caption} className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent p-2 flex flex-col justify-end">
                            <p className="text-white text-xs font-semibold truncate">{post.caption}</p>
                            <p className="text-white/80 text-xs">❤️ {post.likes}</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
      </main>
    </div>
  );
};

export default MediaTeamDashboard;
