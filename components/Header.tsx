
import React from 'react';
import { MagnifyingGlassIcon } from './icons/MagnifyingGlassIcon';
import { PlusIcon } from './icons/PlusIcon';
import { ListBulletIcon } from './icons/ListBulletIcon';
import { Tab } from '../types';

interface HeaderProps {
  activeTab: Tab;
  setActiveTab: (tab: Tab) => void;
}

const Header: React.FC<HeaderProps> = ({ activeTab, setActiveTab }) => {
  const navItemClasses = (tab: Tab) =>
    `flex items-center px-4 py-2 text-sm font-medium rounded-md transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-background focus:ring-accent ${
      activeTab === tab
        ? 'bg-primary text-white'
        : 'text-text-secondary hover:bg-surface hover:text-text-primary'
    }`;

  return (
    <header className="bg-surface shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <h1 className="text-xl font-bold text-text-primary">
              Suspect Recognition System
            </h1>
          </div>
          <nav className="flex space-x-2">
            <button
              onClick={() => setActiveTab(Tab.Search)}
              className={navItemClasses(Tab.Search)}
              aria-current={activeTab === Tab.Search ? 'page' : undefined}
            >
              <MagnifyingGlassIcon className="w-5 h-5 mr-2" />
              Search Database
            </button>
            <button
              onClick={() => setActiveTab(Tab.Add)}
              className={navItemClasses(Tab.Add)}
              aria-current={activeTab === Tab.Add ? 'page' : undefined}
            >
              <PlusIcon className="w-5 h-5 mr-2" />
              Add New Suspect
            </button>
            <button
              onClick={() => setActiveTab(Tab.List)}
              className={navItemClasses(Tab.List)}
              aria-current={activeTab === Tab.List ? 'page' : undefined}
            >
              <ListBulletIcon className="w-5 h-5 mr-2" />
              List Suspects
            </button>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;