export interface Medicine {
  id: string;
  name: string;
  time: string;
  dose: string;
  day: string;
  status: 'taken' | 'missed' | 'pending';
  lastReminderTime?: Date;
  reminderCount?: number;
}

export interface UserProfile {
  name: string;
  age: number;
  location: string;
  condition: string;
  image: string;
  caregiverPhone: string;
  doctorPhone: string;
}

export interface Alert {
  id: string;
  type: 'emergency' | 'reminder' | 'system';
  message: string;
  timestamp: Date;
}
