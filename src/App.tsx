import React, { useState } from 'react';
import {
  CloseIcon,
  GrowthIcon,
  HomeIcon,
  MenuIcon,
  MissionsIcon,
  PlannerIcon,
  ProfileIcon,
} from './components/Icons';
import { Badge } from './components/UI';
import { EvolveProvider, useEvolve } from './context/EvolveContext';
import type { NavTab, SubView } from './types/evolve';
import { AnalyticsView } from './views/AnalyticsView';
import { AttributesView } from './views/AttributesView';
import { DashboardView } from './views/DashboardView';
import { FinanceView } from './views/FinanceView';
import { FitnessView } from './views/FitnessView';
import { GoalsView } from './views/GoalsView';
import { GrowthHubView } from './views/GrowthHubView';
import { HabitsView } from './views/HabitsView';
import { LearningView } from './views/LearningView';
import { MentorView } from './views/MentorView';
import { MentalSocialView } from './views/MentalSocialView';
import { MissionsView } from './views/MissionsView';
import { PlannerView } from './views/PlannerView';
import { ProfileView } from './views/ProfileView';
import { SkillsView } from './views/SkillsView';

const MENU_ITEMS: { id: SubView; label: string }[] = [
  { id: 'dashboard', label: 'My Evolution (Dashboard)' },
  { id: 'attributes', label: 'Character Attributes (10)' },
  { id: 'habits', label: 'Discipline & Habits' },
  { id: 'missions', label: 'Missions & Quests' },
  { id: 'goals', label: 'Goals & Milestones' },
  { id: 'planner', label: 'Daily Planner & Review' },
  { id: 'learning', label: 'Intelligence & Learning' },
  { id: 'fitness', label: 'Physical Development' },
  { id: 'skills', label: 'Skills Development' },
  { id: 'finance', label: 'Business & Finance' },
  { id: 'mental', label: 'Mental & Social' },
  { id: 'analytics', label: 'Analytics & Charts' },
  { id: 'mentor', label: 'Mentor & Templates' },
  { id: 'profile', label: 'Profile, Backup & Data' },
];

const EvolveShell: React.FC = () => {
  const { isLoading, levelInfo } = useEvolve();
  const [activeTab, setActiveTab] = useState<NavTab>('home');
  const [activeView, setActiveView] = useState<SubView>('dashboard');
  const [menuOpen, setMenuOpen] = useState(false);

  const navigateToView = (view: SubView) => {
    setActiveView(view);
    if (view === 'dashboard') setActiveTab('home');
    else if (view === 'missions') setActiveTab('missions');
    else if (view === 'planner' || view === 'goals') setActiveTab('planner');
    else if (view === 'profile') setActiveTab('profile');
    else setActiveTab('growth');
    setMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  };

  const handleBottomTab = (tab: NavTab) => {
    setActiveTab(tab);
    if (tab === 'home') setActiveView('dashboard');
    else if (tab === 'growth') setActiveView('attributes');
    else if (tab === 'missions') setActiveView('missions');
    else if (tab === 'planner') setActiveView('planner');
    else if (tab === 'profile') setActiveView('profile');
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  };

  const renderView = () => {
    if (activeTab === 'growth' && activeView === 'dashboard') {
      return <GrowthHubView onNavigate={navigateToView} />;
    }
    switch (activeView) {
      case 'dashboard':
        return <DashboardView onNavigate={navigateToView} />;
      case 'attributes':
        return (
          <div className="space-y-6">
            <GrowthHubView onNavigate={navigateToView} />
            <div className="border-t border-[#292929] pt-6">
              <AttributesView />
            </div>
          </div>
        );
      case 'habits':
        return <HabitsView />;
      case 'learning':
        return <LearningView />;
      case 'fitness':
        return <FitnessView />;
      case 'skills':
        return <SkillsView />;
      case 'finance':
        return <FinanceView />;
      case 'mental':
        return <MentalSocialView />;
      case 'missions':
        return <MissionsView />;
      case 'goals':
        return <GoalsView />;
      case 'planner':
        return <PlannerView />;
      case 'analytics':
        return <AnalyticsView />;
      case 'mentor':
        return <MentorView />;
      case 'profile':
        return <ProfileView />;
      default:
        return <DashboardView onNavigate={navigateToView} />;
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="text-center space-y-2">
          <p className="text-sm font-semibold tracking-[0.25em] uppercase text-white">EVOLVE</p>
          <p className="text-xs text-[#666666]">Loading local system...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black text-white flex flex-col">
      {/* Top Bar */}
      <header className="sticky top-0 z-30 border-b border-[#292929] bg-black/90 backdrop-blur-sm">
        <div className="mx-auto flex max-w-2xl items-center justify-between px-4 py-3">
          <button
            type="button"
            onClick={() => navigateToView('dashboard')}
            className="flex items-center gap-2.5 text-left"
          >
            <span className="text-sm font-semibold tracking-[0.22em] uppercase text-white">
              EVOLVE
            </span>
            <Badge variant="muted">LVL {levelInfo.level}</Badge>
          </button>

          <button
            type="button"
            aria-label="Open navigation menu"
            onClick={() => setMenuOpen(true)}
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#292929] bg-[#111111] text-white hover:bg-[#181818]"
          >
            <MenuIcon />
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto w-full max-w-2xl flex-1 px-4 pt-5 pb-28">
        {activeView !== 'dashboard' && activeTab === 'growth' && activeView !== 'attributes' && (
          <button
            type="button"
            onClick={() => setActiveView('attributes')}
            className="mb-4 text-xs text-[#A3A3A3] hover:text-white inline-flex items-center gap-1"
          >
            ← All Growth Modules
          </button>
        )}
        {renderView()}
      </main>

      {/* Mobile Bottom Navigation */}
      <nav
        aria-label="Primary navigation"
        className="fixed bottom-0 inset-x-0 z-30 border-t border-[#292929] bg-[#0A0A0A]/95 backdrop-blur-sm pb-safe"
      >
        <div className="mx-auto grid max-w-2xl grid-cols-5">
          {(
            [
              { id: 'home', label: 'Home', Icon: HomeIcon },
              { id: 'growth', label: 'Growth', Icon: GrowthIcon },
              { id: 'missions', label: 'Missions', Icon: MissionsIcon },
              { id: 'planner', label: 'Planner', Icon: PlannerIcon },
              { id: 'profile', label: 'Profile', Icon: ProfileIcon },
            ] as const
          ).map(({ id, label, Icon }) => {
            const active = activeTab === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => handleBottomTab(id)}
                className={`flex flex-col items-center justify-center gap-1 py-2.5 min-h-[56px] transition-colors ${
                  active ? 'text-white' : 'text-[#666666] hover:text-[#A3A3A3]'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span className="text-[10px] font-medium tracking-wide">{label}</span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* Clean Full Menu Drawer */}
      {menuOpen && (
        <div className="fixed inset-0 z-50 bg-black/85 flex justify-end">
          <div className="w-full max-w-xs bg-[#0A0A0A] border-l border-[#292929] h-full flex flex-col">
            <div className="flex items-center justify-between border-b border-[#292929] px-4 py-3.5">
              <span className="text-xs font-semibold uppercase tracking-[0.18em] text-white">
                System Modules
              </span>
              <button
                type="button"
                aria-label="Close menu"
                onClick={() => setMenuOpen(false)}
                className="flex h-9 w-9 items-center justify-center rounded-lg text-[#A3A3A3] hover:text-white"
              >
                <CloseIcon />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto p-3 space-y-1">
              {MENU_ITEMS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => navigateToView(item.id)}
                  className={`w-full text-left px-3.5 py-3 rounded-lg text-sm transition-colors ${
                    activeView === item.id
                      ? 'bg-white text-black font-medium'
                      : 'text-[#A3A3A3] hover:bg-[#181818] hover:text-white'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
            <div className="border-t border-[#292929] p-4 text-[11px] text-[#666666]">
              EVOLVE · Local-First Personal OS
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export function App() {
  return (
    <EvolveProvider>
      <EvolveShell />
    </EvolveProvider>
  );
}

export default App;
