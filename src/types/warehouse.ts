export interface Warehouse {
  id: string;
  name: string;
  address: string;
  city: string;
  state: string;
  zip_code: string;
  country: string;
  timezone: string;
  operating_hours: OperatingHours;
  contact_email: string;
  contact_phone: string;
  public_booking_link: string;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface OperatingHours {
  monday: DayHours;
  tuesday: DayHours;
  wednesday: DayHours;
  thursday: DayHours;
  friday: DayHours;
  saturday: DayHours;
  sunday: DayHours;
}

export interface DayHours {
  is_open: boolean;
  open_time?: string; // HH:MM format
  close_time?: string; // HH:MM format
}

export interface Dock {
  id: string;
  warehouse_id: string;
  name: string;
  number: string;
  coordinates?: {
    x: number;
    y: number;
  };
  capabilities: DockCapability[];
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export type DockCapability = 
  | 'standard'
  | 'refrigerated'
  | 'hazmat'
  | 'oversized'
  | 'rail_accessible'
  | 'dock_plate_required';

export interface SlotRule {
  id: string;
  warehouse_id: string;
  dock_id?: string;
  name: string;
  duration_minutes: number;
  buffer_minutes: number;
  capacity: number;
  overbooking_policy: 'none' | 'percentage' | 'fixed';
  overbooking_value?: number;
  allowed_cargo_types: string[];
  is_recurring: boolean;
  recurrence_pattern?: RecurrencePattern;
  created_at: string;
  updated_at: string;
}

export interface RecurrencePattern {
  frequency: 'daily' | 'weekly' | 'monthly';
  interval: number;
  days_of_week?: number[]; // 0-6 (Sunday-Saturday)
  day_of_month?: number;
  end_date?: string;
}
