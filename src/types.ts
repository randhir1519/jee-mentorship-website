export type LeadFormMode = 'mentorship' | 'test' | 'call';

export interface Lead {
  id?: number;
  created_at?: string;
  full_name: string;
  phone_number: string;
  current_class: string;
  target_year: string;
  mode: string;
}
