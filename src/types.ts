export type Status = 'Active' | 'Inactive';

export interface Customer {
  id: string;
  name: string;
  company: string;
  phone: string;
  email: string;
  country: string;
  status: Status;
  createdAt: string; // ISO Date
}

export type SortKey = 'newest' | 'name' | 'status';
