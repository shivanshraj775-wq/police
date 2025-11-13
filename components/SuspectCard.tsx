
import React from 'react';
import type { Suspect } from '../types';
import { PencilIcon } from './icons/PencilIcon';

interface SuspectCardProps {
  suspect: Suspect;
  onEdit: (suspect: Suspect) => void;
}

const SuspectCard: React.FC<SuspectCardProps> = ({ suspect, onEdit }) => {
  return (
    <div className="bg-background rounded-lg shadow-lg overflow-hidden transform hover:scale-105 transition-transform duration-300 group flex flex-col">
      <img className="h-48 w-full object-cover" src={suspect.photoUrl} alt={suspect.name} />
      <div className="p-4 flex flex-col flex-grow">
        <div className="flex justify-between items-start">
            <div>
                <h3 className="text-lg font-bold text-text-primary">{suspect.name}</h3>
                <p className="text-sm text-accent font-mono">ID: {suspect.id}</p>
            </div>
            <button 
                onClick={() => onEdit(suspect)}
                className="p-2 rounded-full text-text-secondary hover:bg-surface hover:text-accent opacity-0 group-hover:opacity-100 transition-opacity duration-300 focus:outline-none focus:ring-2 focus:ring-accent"
                aria-label={`Edit suspect ${suspect.name}`}
            >
                <PencilIcon className="w-5 h-5" />
            </button>
        </div>
        <div className="mt-3 space-y-1 text-sm text-text-secondary">
          <p><strong>Age:</strong> {suspect.age}</p>
          <p><strong>Last Seen:</strong> {suspect.lastSeen}</p>
          <p><strong>Case ID:</strong> {suspect.caseId}</p>
        </div>
        <p className="mt-4 text-sm text-text-secondary flex-grow">{suspect.description}</p>
        {suspect.tags.length > 0 && (
            <div className="mt-4 pt-3 border-t border-gray-700">
                <h4 className="text-xs font-semibold text-gray-400 uppercase mb-2">Tags</h4>
                <div className="flex flex-wrap gap-2">
                    {suspect.tags.map(tag => (
                        <span key={tag} className="px-2 py-1 bg-secondary text-text-primary text-xs font-medium rounded-full">
                            {tag}
                        </span>
                    ))}
                </div>
            </div>
        )}
      </div>
    </div>
  );
};

export default SuspectCard;
