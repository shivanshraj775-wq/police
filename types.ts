
export interface Suspect {
  id: string;
  name: string;
  age: number;
  lastSeen: string;
  caseId: string;
  photoUrl: string;
  description: string;
  tags: string[];
}

export enum Tab {
  Search = 'search',
  Add = 'add',
  List = 'list',
}

export interface GeminiSuspectAnalysis {
    estimatedAge: number;
    gender: string;
    hairColor: string;
    facialHair: string;
    notableFeatures: string[];
    clothing: string[];
}