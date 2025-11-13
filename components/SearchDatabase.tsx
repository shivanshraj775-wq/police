
import React, { useState, useCallback } from 'react';
import type { Suspect, GeminiSuspectAnalysis } from '../types';
import { analyzeImageForSuspectDescription } from '../services/geminiService';
import SuspectCard from './SuspectCard';
import Spinner from './Spinner';
import { UploadIcon } from './icons/UploadIcon';
import { MagnifyingGlassIcon } from './icons/MagnifyingGlassIcon';

interface SearchDatabaseProps {
  knownSuspects: Suspect[];
  onEditSuspect: (suspect: Suspect) => void;
}

const fileToBase64 = (file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => {
      const result = (reader.result as string).split(',')[1];
      resolve(result);
    };
    reader.onerror = (error) => reject(error);
  });
};

const SearchDatabase: React.FC<SearchDatabaseProps> = ({ knownSuspects, onEditSuspect }) => {
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [matches, setMatches] = useState<Suspect[]>([]);
  const [analysis, setAnalysis] = useState<GeminiSuspectAnalysis | null>(null);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setImageFile(file);
      setImagePreview(URL.createObjectURL(file));
      setMatches([]);
      setAnalysis(null);
      setError(null);
    }
  };

  const findMatches = (analysisResult: GeminiSuspectAnalysis): Suspect[] => {
    const analysisTags = [
        analysisResult.gender.toLowerCase(),
        analysisResult.hairColor.toLowerCase().replace(" hair", ""),
        analysisResult.facialHair.toLowerCase(),
        ...analysisResult.notableFeatures.map(f => f.toLowerCase()),
    ].filter(tag => tag !== 'none' && tag);
    
    return knownSuspects.map(suspect => {
        let score = 0;
        const suspectTags = suspect.tags.map(t => t.toLowerCase());
        
        analysisTags.forEach(tag => {
            if (suspectTags.some(st => st.includes(tag) || tag.includes(st))) {
                score++;
            }
        });
        
        // age proximity bonus
        if (Math.abs(suspect.age - analysisResult.estimatedAge) <= 5) {
            score += 2;
        }

        return {...suspect, score};
    }).filter(suspect => suspect.score > 0).sort((a, b) => b.score - a.score);
  };

  const handleSearch = useCallback(async () => {
    if (!imageFile) {
      setError('Please select an image file to search.');
      return;
    }
    setIsLoading(true);
    setError(null);
    setMatches([]);
    setAnalysis(null);

    try {
      const base64Image = await fileToBase64(imageFile);
      const analysisResult = await analyzeImageForSuspectDescription(base64Image);
      setAnalysis(analysisResult);
      const foundMatches = findMatches(analysisResult);
      setMatches(foundMatches);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unknown error occurred.');
    } finally {
      setIsLoading(false);
    }
  }, [imageFile, knownSuspects]);

  return (
    <div className="space-y-8">
      <div className="bg-surface rounded-lg shadow p-6">
        <h2 className="text-2xl font-bold text-text-primary mb-4">Search for Suspect</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
            <div>
                 <label htmlFor="image-upload" className="block text-sm font-medium text-text-secondary mb-2">Upload Image</label>
                <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-dashed border-gray-600 rounded-md hover:border-accent transition">
                    <div className="space-y-1 text-center">
                        <UploadIcon className="mx-auto h-12 w-12 text-gray-500" />
                        <div className="flex text-sm text-gray-400">
                        <label htmlFor="image-upload" className="relative cursor-pointer bg-surface rounded-md font-medium text-accent hover:text-blue-400 focus-within:outline-none">
                            <span>Upload a file</span>
                            <input id="image-upload" name="image-upload" type="file" className="sr-only" accept="image/*" onChange={handleImageChange} />
                        </label>
                        <p className="pl-1">or drag and drop</p>
                        </div>
                        <p className="text-xs text-gray-500">PNG, JPG, GIF up to 10MB</p>
                    </div>
                </div>
            </div>
            <div className="flex flex-col items-center justify-center">
                {imagePreview ? (
                    <img src={imagePreview} alt="Suspect preview" className="h-48 w-48 object-cover rounded-lg shadow-lg" />
                ) : (
                    <div className="h-48 w-48 bg-gray-700 rounded-lg flex items-center justify-center text-gray-500">
                        Image Preview
                    </div>
                )}
            </div>
        </div>
        <div className="mt-6 flex justify-end">
            <button
                onClick={handleSearch}
                disabled={!imageFile || isLoading}
                className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-primary hover:bg-blue-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-accent disabled:bg-gray-500 disabled:cursor-not-allowed"
            >
                {isLoading ? <Spinner /> : <MagnifyingGlassIcon className="w-5 h-5 mr-2" />}
                {isLoading ? 'Analyzing...' : 'Search Database'}
            </button>
        </div>
        {error && <p className="mt-4 text-red-400 text-center">{error}</p>}
      </div>

      {(isLoading || matches.length > 0 || analysis) && (
        <div className="bg-surface rounded-lg shadow p-6">
            <h3 className="text-xl font-bold text-text-primary mb-4">Search Results</h3>
            {isLoading && <div className="text-center p-8"><Spinner /></div>}
            {analysis && !isLoading && (
                 <div className="bg-background p-4 rounded-lg mb-6">
                    <h4 className="font-semibold text-accent mb-2">Image Analysis Report</h4>
                    <ul className="text-sm text-text-secondary grid grid-cols-2 md:grid-cols-3 gap-2">
                        <li><strong>Gender:</strong> {analysis.gender}</li>
                        <li><strong>Est. Age:</strong> {analysis.estimatedAge}</li>
                        <li><strong>Hair:</strong> {analysis.hairColor}</li>
                        <li><strong>Facial Hair:</strong> {analysis.facialHair}</li>
                        {analysis.notableFeatures.length > 0 && <li><strong>Features:</strong> {analysis.notableFeatures.join(', ')}</li>}
                    </ul>
                 </div>
            )}
            {matches.length > 0 && (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {matches.map(suspect => <SuspectCard key={suspect.id} suspect={suspect} onEdit={onEditSuspect} />)}
                </div>
            )}
            {!isLoading && analysis && matches.length === 0 && <p className="text-text-secondary text-center py-4">No potential matches found in the database based on the analysis.</p>}
        </div>
      )}
    </div>
  );
};

export default SearchDatabase;
