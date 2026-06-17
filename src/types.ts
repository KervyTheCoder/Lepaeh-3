export interface Event {
  id: string;
  title: string;
  category: string;
  date: any; // Firestore Timestamp
  timeRange: string;
  department: string;
  location: string;
  description: string;
}
