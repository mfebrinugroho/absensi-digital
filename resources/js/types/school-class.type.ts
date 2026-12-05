export interface SchoolClass {
  id: number;
  uuid: string;
  name: string;
  grade: string;
  major: string;
  room: string;
  created_at: string;
  updated_at: string;
}

export interface SchoolClassSelect {
  id: number;
  name: string;
  major: string;
}
