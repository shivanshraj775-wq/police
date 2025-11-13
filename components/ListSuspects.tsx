
import React, { useState } from 'react';
import type { Suspect } from '../types';
import { PencilIcon } from './icons/PencilIcon';
import { MagnifyingGlassIcon } from './icons/MagnifyingGlassIcon';

interface ListSuspectsProps {
  suspects: Suspect[];
  onEditSuspect: (suspect: Suspect) => void;
}

const ListSuspects: React.FC<ListSuspectsProps> = ({ suspects, onEditSuspect }) => {
  const [filter, setFilter] = useState('');

  const filteredSuspects = suspects.filter(suspect => {
    const searchTerm = filter.toLowerCase();
    return (
      suspect.name.toLowerCase().includes(searchTerm) ||
      suspect.caseId.toLowerCase().includes(searchTerm) ||
      suspect.tags.some(tag => tag.toLowerCase().includes(searchTerm))
    );
  });

  return (
    <div className="bg-surface rounded-lg shadow-lg overflow-hidden">
      <div className="p-6 border-b border-gray-700">
        <h2 className="text-2xl font-bold text-text-primary">Suspect Database</h2>
        <p className="text-sm text-text-secondary mt-1">
          Browse and manage all suspect records. Currently showing {filteredSuspects.length} of {suspects.length} records.
        </p>
        <div className="mt-4 relative">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <MagnifyingGlassIcon className="h-5 w-5 text-gray-400" />
          </div>
          <input
            type="text"
            placeholder="Filter by name, case ID, or tag..."
            value={filter}
            onChange={e => setFilter(e.target.value)}
            className="block w-full pl-10 pr-3 py-2 bg-gray-700 border border-gray-600 rounded-md text-text-primary placeholder-gray-400 focus:outline-none focus:ring-accent focus:border-accent sm:text-sm"
          />
        </div>
      </div>
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-700">
          <thead className="bg-gray-800">
            <tr>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                Suspect
              </th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                Details
              </th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                Tags
              </th>
              <th scope="col" className="relative px-6 py-3">
                <span className="sr-only">Edit</span>
              </th>
            </tr>
          </thead>
          <tbody className="bg-surface divide-y divide-gray-700">
            {filteredSuspects.map(suspect => (
              <tr key={suspect.id} className="hover:bg-gray-800 transition-colors">
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center">
                    <div className="flex-shrink-0 h-12 w-12">
                      <img className="h-12 w-12 rounded-full object-cover" src={suspect.photoUrl} alt={suspect.name} />
                    </div>
                    <div className="ml-4">
                      <div className="text-sm font-medium text-text-primary">{suspect.name}</div>
                      <div className="text-sm text-accent font-mono">{suspect.caseId}</div>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm text-text-secondary">Age: {suspect.age}</div>
                  <div className="text-sm text-text-secondary">Last Seen: {suspect.lastSeen}</div>
                </td>
                <td className="px-6 py-4">
                  <div className="flex flex-wrap gap-1 max-w-xs">
                    {suspect.tags.map(tag => (
                      <span key={tag} className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-secondary text-text-primary">
                        {tag}
                      </span>
                    ))}
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                  <button
                    onClick={() => onEditSuspect(suspect)}
                    className="p-2 rounded-full text-text-secondary hover:bg-background hover:text-accent focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-surface focus:ring-accent"
                    aria-label={`Edit ${suspect.name}`}
                  >
                    <PencilIcon className="w-5 h-5" />
                  </button>
                </td>
              </tr>
            ))}
            {filteredSuspects.length === 0 && (
              <tr>
                <td colSpan={4} className="text-center py-12 text-text-secondary">
                  No suspects found matching "{filter}".
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ListSuspects;
