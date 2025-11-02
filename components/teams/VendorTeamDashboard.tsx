import React, { useState } from 'react';
import type { TeamMember } from '../../types';
import { ApplicationStatus } from '../../types';
import { MOCK_APPLICATIONS, MOCK_VENDORS, MOCK_EVENTS } from '../../constants';
import VendorCard from '../VendorCard';
import { BriefcaseIcon, BellIcon, MailIcon, LogoutIcon } from '../IconComponents';

const VendorTeamDashboard: React.FC<{ user: TeamMember, onLogout: () => void }> = ({ user, onLogout }) => {
  const [activeTab, setActiveTab] = useState<ApplicationStatus>(ApplicationStatus.Pending);
  const eventId = user.assignedEventId;
  const event = MOCK_EVENTS.find(e => e.id === eventId);
  const applications = MOCK_APPLICATIONS.filter(app => app.eventId === eventId);

  const filteredApps = applications.filter(app => app.status === activeTab);
  
  const getStatusPill = (status: ApplicationStatus) => {
    switch (status) {
        case ApplicationStatus.Approved: return <span className="px-2 py-1 text-xs font-semibold rounded-full bg-success/10 text-success-dark">Approved</span>;
        case ApplicationStatus.Rejected: return <span className="px-2 py-1 text-xs font-semibold rounded-full bg-danger/10 text-danger-dark">Rejected</span>;
        case ApplicationStatus.Pending:
        default: return <span className="px-2 py-1 text-xs font-semibold rounded-full bg-accent/20 text-accent-dark">Pending</span>;
    }
  }

  return (
    <div className="flex h-screen w-screen bg-background">
      <nav className="w-20 lg:w-64 h-full bg-surface border-r border-border flex flex-col flex-shrink-0">
        <div className="p-4 lg:p-6 border-b border-border">
          <a href="#" className="text-2xl lg:text-3xl font-bold text-text-primary">V<span className="hidden lg:inline">endor</span><span className="text-primary">.</span></a>
        </div>
        <div className="px-2 lg:px-4 py-6 flex-grow">
          <ul className="space-y-2">
            <li><button className="w-full flex items-center justify-center lg:justify-start px-3 py-2.5 text-sm font-semibold rounded-md bg-primary/10 text-primary"><BriefcaseIcon className="w-5 h-5 lg:mr-3" /><span className="hidden lg:inline">Applications</span></button></li>
            <li><button className="w-full flex items-center justify-center lg:justify-start px-3 py-2.5 text-sm font-semibold rounded-md text-text-secondary hover:bg-background"><BellIcon className="w-5 h-5 lg:mr-3" /><span className="hidden lg:inline">Announcements</span></button></li>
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
                <h1 className="text-3xl font-bold text-text-primary">Vendor Management</h1>
                <p className="text-text-secondary mt-1">Event: {event?.name || 'N/A'}</p>
            </div>
        </header>
        
        <div className="border-b border-border mb-6">
            <div className="flex space-x-8">
                {(Object.values(ApplicationStatus)).map(status => (
                    <button key={status} onClick={() => setActiveTab(status)} className={`py-3 px-1 font-semibold transition-colors duration-200 ${activeTab === status ? 'text-primary border-b-2 border-primary' : 'text-text-secondary hover:text-text-primary/80'}`}>
                        {status} ({applications.filter(a => a.status === status).length})
                    </button>
                ))}
            </div>
        </div>

        <div className="space-y-4">
            {filteredApps.map(app => {
                const vendor = MOCK_VENDORS.find(v => v.id === app.vendorId);
                if (!vendor) return null;
                return (
                    <div key={app.id} className="bg-surface p-4 rounded-lg border border-border flex flex-col md:flex-row md:items-center justify-between gap-4">
                        <VendorCard vendor={vendor} />
                        <div className="flex-shrink-0 flex items-center gap-4">
                            {getStatusPill(app.status)}
                             {app.status === ApplicationStatus.Pending && (
                                <div className="flex space-x-2">
                                    <button className="px-3 py-1 text-xs text-white bg-success rounded-md hover:bg-success-dark">Approve</button>
                                    <button className="px-3 py-1 text-xs text-white bg-danger rounded-md hover:bg-danger-dark">Reject</button>
                                </div>
                            )}
                        </div>
                    </div>
                );
            })}
            {filteredApps.length === 0 && (
                <div className="text-center py-20 border-2 border-dashed border-border rounded-lg">
                    <h2 className="text-xl font-semibold text-text-primary">No applications in this category.</h2>
                </div>
            )}
        </div>
      </main>
    </div>
  );
};

export default VendorTeamDashboard;
