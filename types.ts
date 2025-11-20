export interface DayItinerary {
  day: string;
  date: string;
  route: string;
  distance: string;
  altitude: string;
  location: string;
  highlight: string;
  goldenMoment: string; // Sunrise/Sunset/Golden Mountain
  accommodation: string;
  notes?: string;
}

export interface Expense {
  id: string;
  category: 'Food' | 'Transport' | 'Stay' | 'Ticket' | 'Other';
  amount: number;
  description: string;
  date: string;
}

export interface PreparationItem {
  id: string;
  category: 'Docs' | 'Gear' | 'Health' | 'Car' | 'Other';
  item: string;
  checked: boolean;
}

export enum ViewState {
  OVERVIEW = 'overview',
  DETAIL = 'detail',
  EXPENSES = 'expenses',
  PREPARATION = 'preparation',
}