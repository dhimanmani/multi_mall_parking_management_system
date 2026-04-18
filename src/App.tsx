/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { ParkingProvider, useParking } from './context/ParkingContext';
import { LandingPage } from './pages/Landing';
import { Sidebar } from './components/Sidebar';
import { Dashboard } from './components/Dashboard';
import { SlotMap } from './components/SlotMap';
import { EntryExit } from './components/EntryExit';
import { Reports } from './components/Reports';
import { Settings } from './components/Settings';
import { motion, AnimatePresence } from 'motion/react';

const MainApp: React.FC = () => {
  const { user } = useParking();
  const [activeTab, setActiveTab] = useState('dashboard');

  if (!user) {
    return <LandingPage />;
  }

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard': return <Dashboard />;
      case 'slots': return <SlotMap />;
      case 'entry': return <EntryExit mode="entry" />;
      case 'exit': return <EntryExit mode="exit" />;
      case 'reports': return <Reports />;
      case 'settings': return <Settings />;
      default: return <Dashboard />;
    }
  };

  return (
    <div className="flex h-screen bg-[#050505] text-zinc-300 overflow-hidden font-sans selection:bg-emerald-500/30 selection:text-emerald-500">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      
      <main className="flex-1 overflow-y-auto relative">
        {/* Background Ambient Glow */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-emerald-500/5 blur-[120px] rounded-full -mr-64 -mt-64 pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-blue-500/5 blur-[100px] rounded-full -ml-48 -mb-48 pointer-events-none" />

        <div className="max-w-7xl mx-auto p-8 lg:p-12 relative z-10">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3, ease: 'easeInOut' }}
            >
              {renderContent()}
            </motion.div>
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
};

export default function App() {
  return (
    <ParkingProvider>
      <MainApp />
    </ParkingProvider>
  );
}

