import React from 'react';
import type { TeamMember } from '../../types';
import { HomeIcon, LogoutIcon } from '../IconComponents';

const HospitalityTeamDashboard: React.FC<{ user: TeamMember, onLogout: () => void }> = ({ user, onLogout }) => {
  return (
    <div className="flex h-screen w-screen bg-background items-center justify-center text-center p-8">
      <div>
        <HomeIcon className="w-16 h-16 mx-auto text-primary mb-4" />
        <h1 className="text-3xl font-bold text-text-primary">Hospitality Dashboard</h1>
        <p className="text-text-secondary mt-2">Welcome, {user.name}.</p>
        <p className="text-text-secondary mt-1">This dashboard is under construction.</p>
         <button
            onClick={onLogout}
            className="mt-8 inline-flex items-center justify-center px-6 py-3 bg-primary text-white font-bold rounded-lg hover:opacity-90"
        >
            <LogoutIcon className="w-5 h-5 mr-2" />
            Logout
        </button>
      </div>
    </div>
  );
};

export default HospitalityTeamDashboard;
