export interface Booking {
  id: string;
  warehouse_id: string;
  dock_id: string;
  carrier_name: string;
  trailer_plate: string;
  driver_name?: string;
  driver_phone?: string;
  driver_email?: string;
  eta: string; // ISO datetime
  cargo_details: CargoDetails;
  special_requirements: SpecialRequirement[];
  status: BookingStatus;
  booking_reference: string;
  qr_code: string;
  modify_token: string;
  cancel_token: string;
  created_at: string;
  updated_at: string;
}

export interface CargoDetails {
  pallets: number;
  weight?: number; // in pounds
  temperature_controlled?: boolean;
  temperature_range?: {
    min: number;
    max: number;
  };
  hazmat: boolean;
  hazmat_class?: string;
  description?: string;
}

export type SpecialRequirement = 
  | 'tailgate_required'
  | 'dock_plate_required'
  | 'special_equipment'
  | 'oversized_load'
  | 'escort_required';

export type BookingStatus = 
  | 'pending'
  | 'confirmed'
  | 'arrived'
  | 'waiting'
  | 'in_progress'
  | 'completed'
  | 'cancelled'
  | 'no_show';

export interface BookingSlot {
  id: string;
  warehouse_id: string;
  dock_id: string;
  start_time: string; // ISO datetime
  end_time: string; // ISO datetime
  capacity: number;
  available_capacity: number;
  bookings: Booking[];
  is_available: boolean;
}

export interface BookingCreateInput {
  warehouse_id: string;
  dock_id: string;
  carrier_name: string;
  trailer_plate: string;
  driver_name?: string;
  driver_phone?: string;
  driver_email?: string;
  eta: string;
  cargo_details: CargoDetails;
  special_requirements: SpecialRequirement[];
  slot_id: string;
}

export interface BookingUpdateInput {
  carrier_name?: string;
  trailer_plate?: string;
  driver_name?: string;
  driver_phone?: string;
  driver_email?: string;
  eta?: string;
  cargo_details?: Partial<CargoDetails>;
  special_requirements?: SpecialRequirement[];
}

export interface Visit {
  id: string;
  booking_id: string;
  warehouse_id: string;
  dock_id: string;
  status: VisitStatus;
  assigned_ramp?: string;
  priority: VisitPriority;
  timeline: VisitEvent[];
  notes: VisitNote[];
  files: VisitFile[];
  created_at: string;
  updated_at: string;
}

export type VisitStatus = 
  | 'scheduled'
  | 'arrived'
  | 'waiting'
  | 'in_progress'
  | 'completed'
  | 'cancelled';

export type VisitPriority = 'low' | 'normal' | 'high' | 'urgent';

export interface VisitEvent {
  id: string;
  visit_id: string;
  event_type: VisitEventType;
  timestamp: string;
  user_id?: string;
  user_name?: string;
  notes?: string;
  metadata?: Record<string, any>;
}

export type VisitEventType = 
  | 'booked'
  | 'arrived'
  | 'assigned'
  | 'started'
  | 'completed'
  | 'cancelled'
  | 'no_show'
  | 'delayed'
  | 'escalated';

export interface VisitNote {
  id: string;
  visit_id: string;
  user_id: string;
  user_name: string;
  content: string;
  is_internal: boolean;
  created_at: string;
}

export interface VisitFile {
  id: string;
  visit_id: string;
  filename: string;
  file_type: string;
  file_size: number;
  url: string;
  uploaded_by: string;
  uploaded_at: string;
}
