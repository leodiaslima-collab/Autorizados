
export interface AuthorizedPerson {
  name: string;
  relationship: string;
}

export interface Student {
  name: string;
  authorized: AuthorizedPerson[];
  shift: 'I' | 'M' | 'T';
}

export interface SchoolClass {
  name: string;
  students: Student[];
}