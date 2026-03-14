export interface Course {
  id: number;
  category: string;
  name: string;
  duration: string;
  eligibility: string;
  departments: string;
  fee_general: number;
  fee_reservation: number;
  fee_management: number;
}

export interface Transport {
  id: number;
  route_no: string;
  location: string;
  timing: string;
  pickup_points: string;
}

export interface Facility {
  id: number;
  type: 'Hostel' | 'Lab' | 'Canteen' | 'Water' | 'Sports' | 'Placement';
  name: string;
  details: string;
  extra_info?: string;
  photo_url?: string;
}

export interface Rule {
  id: number;
  category: string;
  rule_text: string;
}

export interface CollegeEvent {
  id: number;
  name: string;
  date: string;
  description: string;
  photo_url?: string;
}

export interface Club {
  id: number;
  name: string;
  description: string;
  photo_url?: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}
