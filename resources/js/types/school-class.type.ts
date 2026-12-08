import { Major } from './major.type';

export interface SchoolClass {
  id: number;
  uuid: string;
  name: string;
  grade: number;
  major_id: number;
  major: Major;
  created_at: string;
  updated_at: string;
}

export interface SchoolClassSelect {
  id: number;
  name: string;
  major_id: number;
  major: Major;
}
