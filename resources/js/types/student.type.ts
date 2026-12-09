import { SchoolClass } from './school-class.type';

export interface Student {
  id: number;
  uuid: string;
  nis: string;
  name: string;
  gender: string;
  school_class_id: number;
  school_class: SchoolClass;
  photo: string;
  photo_url: string;
  status: string;
  created_at: string;
  updated_at: string;
}
