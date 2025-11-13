
import React, { useState, useEffect } from 'react';
import type { Suspect } from '../types';
import { UserCircleIcon } from './icons/UserCircleIcon';
import { PencilIcon } from './icons/PencilIcon';

interface EditSuspectProps {
  suspectToEdit: Suspect;
  onUpdateSuspect: (updatedSuspect: Suspect) => void;
  onCancel: () => void;
}

const EditSuspect: React.FC<EditSuspectProps> = ({ suspectToEdit, onUpdateSuspect, onCancel }) => {
  const [name, setName] = useState('');
  const [age, setAge] = useState('');
  const [lastSeen, setLastSeen] = useState('');
  const [caseId, setCaseId] = useState('');
  const [description, setDescription] = useState('');
  const [tags, setTags] = useState('');
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setName(suspectToEdit.name);
    setAge(String(suspectToEdit.age));
    setLastSeen(suspectToEdit.lastSeen);
    setCaseId(suspectToEdit.caseId);
    setDescription(suspectToEdit.description);
    setTags(suspectToEdit.tags.join(', '));
    setImagePreview(suspectToEdit.photoUrl);
    setImageFile(null);
    setError(null);
  }, [suspectToEdit]);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setImageFile(file);
      setImagePreview(URL.createObjectURL(file));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !age || !lastSeen || !caseId || !description || !imagePreview) {
      setError('All fields and a photo are required.');
      return;
    }
    
    setError(null);
    onUpdateSuspect({
      ...suspectToEdit,
      name,
      age: parseInt(age, 10),
      lastSeen,
      caseId,
      description,
      tags: tags.split(',').map(tag => tag.trim()).filter(Boolean),
      photoUrl: imagePreview,
    });
  };
  
  const inputStyles = "block w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-md text-text-primary placeholder-gray-400 focus:outline-none focus:ring-accent focus:border-accent sm:text-sm";

  return (
    <div className="max-w-4xl mx-auto bg-surface rounded-lg shadow p-8">
      <h2 className="text-2xl font-bold text-text-primary mb-6">Edit Suspect Details (ID: {suspectToEdit.id})</h2>
      <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="md:col-span-2 space-y-4">
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-text-secondary">Full Name / Alias</label>
            <input type="text" id="name" value={name} onChange={e => setName(e.target.value)} className={inputStyles} required />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label htmlFor="age" className="block text-sm font-medium text-text-secondary">Age</label>
              <input type="number" id="age" value={age} onChange={e => setAge(e.target.value)} className={inputStyles} required />
            </div>
            <div>
              <label htmlFor="case-id" className="block text-sm font-medium text-text-secondary">Case ID</label>
              <input type="text" id="case-id" value={caseId} onChange={e => setCaseId(e.target.value)} className={inputStyles} required />
            </div>
          </div>
          <div>
            <label htmlFor="last-seen" className="block text-sm font-medium text-text-secondary">Last Known Location</label>
            <input type="text" id="last-seen" value={lastSeen} onChange={e => setLastSeen(e.target.value)} className={inputStyles} required />
          </div>
           <div>
            <label htmlFor="description" className="block text-sm font-medium text-text-secondary">Description</label>
            <textarea id="description" value={description} onChange={e => setDescription(e.target.value)} rows={3} className={inputStyles} required />
          </div>
          <div>
            <label htmlFor="tags" className="block text-sm font-medium text-text-secondary">Tags (comma-separated)</label>
            <input type="text" id="tags" value={tags} onChange={e => setTags(e.target.value)} className={inputStyles} placeholder="e.g. scar, tattoo, glasses" />
          </div>
        </div>

        <div className="space-y-2">
            <label className="block text-sm font-medium text-text-secondary text-center">Suspect Photo</label>
            <div className="flex flex-col items-center">
                {imagePreview ? (
                     <img src={imagePreview} alt="Suspect" className="h-40 w-40 object-cover rounded-full shadow-lg mb-4" />
                ) : (
                    <UserCircleIcon className="h-40 w-40 text-gray-600 mb-4" />
                )}
                <label htmlFor="photo-upload" className="cursor-pointer px-4 py-2 border border-gray-600 text-sm font-medium rounded-md text-text-secondary bg-gray-700 hover:bg-gray-600">
                    <span>Change Photo</span>
                    <input id="photo-upload" type="file" className="sr-only" accept="image/*" onChange={handleImageChange} />
                </label>
            </div>
        </div>
        
        <div className="md:col-span-3">
             {error && <p className="text-red-400 text-center mb-4">{error}</p>}
             <div className="flex gap-4">
                <button type="button" onClick={onCancel} className="w-full flex justify-center items-center py-3 px-4 border border-gray-600 rounded-md shadow-sm text-base font-medium text-text-secondary bg-gray-700 hover:bg-gray-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-accent">
                    Cancel
                </button>
                <button type="submit" className="w-full flex justify-center items-center py-3 px-4 border border-transparent rounded-md shadow-sm text-base font-medium text-white bg-primary hover:bg-blue-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-accent">
                    <PencilIcon className="w-5 h-5 mr-2" />
                    Update Suspect
                </button>
             </div>
        </div>
      </form>
    </div>
  );
};

export default EditSuspect;
