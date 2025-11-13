
import React, { useState } from 'react';
import Header from './components/Header';
import SearchDatabase from './components/SearchDatabase';
import AddNewSuspect from './components/AddNewSuspect';
import EditSuspect from './components/EditSuspect';
import ListSuspects from './components/ListSuspects';
import type { Suspect } from './types';
import { Tab } from './types';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<Tab>(Tab.Search);
  const [editingSuspect, setEditingSuspect] = useState<Suspect | null>(null);
  const [suspects, setSuspects] = useState<Suspect[]>([
    {
      id: 'S001',
      name: 'John "The Ghost" Doe',
      age: 34,
      lastSeen: 'Downtown, Central City',
      caseId: 'CC-2023-4589',
      photoUrl: 'https://picsum.photos/seed/johndoe/400/400',
      description: 'Known for his elusive nature. Often seen near the financial district. Key suspect in a series of high-profile robberies.',
      tags: ['male', 'brown hair', 'beard', 'scar on left cheek', 'robbery'],
    },
    {
      id: 'S002',
      name: 'Jane "Shadow" Smith',
      age: 28,
      lastSeen: 'Westside Docks',
      caseId: 'WC-2024-1023',
      photoUrl: 'https://picsum.photos/seed/janesmith/400/400',
      description: 'Expert in infiltration and data theft. Believed to be working with an international syndicate.',
      tags: ['female', 'blonde hair', 'glasses', 'tattoo on neck', 'hacker'],
    },
     {
      id: 'S003',
      name: 'Mike "Hammer" Johnson',
      age: 45,
      lastSeen: 'Industrial District',
      caseId: 'ID-2022-7754',
      photoUrl: 'https://picsum.photos/seed/mikejohnson/400/400',
      description: 'Enforcer for a local crime ring. Considered armed and dangerous. Approaches with caution.',
      tags: ['male', 'bald', 'mustache', 'heavy build', 'enforcer'],
    },
  ]);

  const handleAddSuspect = (newSuspect: Omit<Suspect, 'id'>) => {
    const newId = `S${String(suspects.length + 1).padStart(3, '0')}`;
    const suspectToAdd: Suspect = {
      ...newSuspect,
      id: newId,
    };
    setSuspects(prevSuspects => [suspectToAdd, ...prevSuspects]);
    setActiveTab(Tab.Search); // Switch back to search after adding
  };

  const handleStartEdit = (suspect: Suspect) => {
    setEditingSuspect(suspect);
  };

  const handleUpdateSuspect = (updatedSuspect: Suspect) => {
    setSuspects(prevSuspects => 
      prevSuspects.map(s => s.id === updatedSuspect.id ? updatedSuspect : s)
    );
    setEditingSuspect(null);
    setActiveTab(Tab.List);
  };

  const handleCancelEdit = () => {
    setEditingSuspect(null);
  };

  const renderContent = () => {
    if (editingSuspect) {
      return (
        <EditSuspect 
          suspectToEdit={editingSuspect}
          onUpdateSuspect={handleUpdateSuspect}
          onCancel={handleCancelEdit}
        />
      );
    }
    
    switch (activeTab) {
      case Tab.Search:
        return <SearchDatabase knownSuspects={suspects} onEditSuspect={handleStartEdit} />;
      case Tab.Add:
        return <AddNewSuspect onAddSuspect={handleAddSuspect} />;
      case Tab.List:
        return <ListSuspects suspects={suspects} onEditSuspect={handleStartEdit} />;
      default:
        return <SearchDatabase knownSuspects={suspects} onEditSuspect={handleStartEdit} />;
    }
  };

  return (
    <div className="min-h-screen bg-background font-sans">
      <Header activeTab={activeTab} setActiveTab={setActiveTab} />
      <main className="p-4 sm:p-6 lg:p-8">
        <div className="max-w-7xl mx-auto">
          {renderContent()}
        </div>
      </main>
    </div>
  );
};

export default App;