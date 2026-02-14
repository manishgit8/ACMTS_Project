import { Sidebar } from './components/Sidebar';
import { TopBar } from './components/TopBar';
import { DashboardHero } from './components/DashboardHero';
import { SubjectCards } from './components/SubjectCards';
import { ConceptList } from './components/ConceptList';
import { SubjectsPage } from './components/SubjectsPage';
import { SettingsPage } from './components/SettingsPage';
import { useState } from 'react';

export default function App() {
  const [activeTab, setActiveTab] = useState('Dashboard');

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar */}
      <Sidebar activeTab={activeTab} onTabChange={setActiveTab} />

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top Bar */}
        <TopBar />

        {/* Dashboard Content */}
        <main className="flex-1 overflow-y-auto">
          <div className="max-w-7xl mx-auto px-8 py-8 space-y-8">
            {activeTab === 'Dashboard' && (
              <>
                {/* Hero Section with Progress Ring */}
                <DashboardHero />

                {/* Subject Cards */}
                <SubjectCards />

                {/* Expanded Concept List */}
                <ConceptList />
              </>
            )}

            {activeTab === 'Subjects' && <SubjectsPage />}
            {activeTab === 'Settings' && <SettingsPage />}
          </div>
        </main>
      </div>
    </div>
  );
}