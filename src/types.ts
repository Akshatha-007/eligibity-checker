export interface UserProfile {
  name: string;
  age: number;
  gender: string;
  income: number;
  occupation: string;
  state: string;
  district: string;
  category: string; // SC/ST/OBC/General
  specialConditions: string[]; // Farmer, Student, Disabled, etc.
}

export interface Scheme {
  id: string;
  name: string;
  category: "Central" | "State";
  description: string;
  benefits: string[];
  documents: string[];
  steps: string[];
}

export interface Document {
  id: string;
  name: string;
  type: string;
  url: string;
  locked: boolean;
}
