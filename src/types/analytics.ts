export interface AnalyticsMetrics {
  total_bookings: number;
  completed_visits: number;
  on_time_percentage: number;
  average_detention_minutes: number;
  dock_utilization: number;
  carrier_satisfaction: number;
  revenue: number;
  cost_savings: number;
}

export interface DetentionReport {
  visit_id: string;
  carrier_name: string;
  trailer_plate: string;
  scheduled_arrival: string;
  actual_arrival: string;
  detention_minutes: number;
  detention_cost: number;
  cause_code?: string;
  notes?: string;
}

export interface UtilizationReport {
  dock_id: string;
  dock_name: string;
  date: string;
  total_hours: number;
  utilized_hours: number;
  utilization_percentage: number;
  peak_hours: string[];
  low_utilization_periods: TimePeriod[];
}

export interface TimePeriod {
  start_time: string;
  end_time: string;
  duration_minutes: number;
}

export interface SLAMetrics {
  on_time_arrivals: number;
  total_arrivals: number;
  on_time_percentage: number;
  average_processing_time_minutes: number;
  sla_breaches: number;
  sla_breach_percentage: number;
}

export interface ReportTemplate {
  id: string;
  name: string;
  description: string;
  type: ReportType;
  metrics: string[];
  filters: ReportFilter[];
  schedule?: ReportSchedule;
  is_public: boolean;
  created_by: string;
  created_at: string;
  updated_at: string;
}

export type ReportType = 
  | 'detention'
  | 'utilization'
  | 'sla_compliance'
  | 'carrier_performance'
  | 'custom';

export interface ReportFilter {
  field: string;
  operator: FilterOperator;
  value: any;
  label: string;
}

export type FilterOperator = 
  | 'equals'
  | 'not_equals'
  | 'contains'
  | 'not_contains'
  | 'greater_than'
  | 'less_than'
  | 'between'
  | 'in'
  | 'not_in';

export interface ReportSchedule {
  frequency: 'daily' | 'weekly' | 'monthly';
  day_of_week?: number;
  day_of_month?: number;
  time: string; // HH:MM format
  recipients: string[];
  format: 'csv' | 'excel' | 'pdf';
}

export interface ChartData {
  labels: string[];
  datasets: ChartDataset[];
}

export interface ChartDataset {
  label: string;
  data: number[];
  backgroundColor?: string | string[];
  borderColor?: string | string[];
  borderWidth?: number;
  fill?: boolean;
}

export interface DashboardWidget {
  id: string;
  type: WidgetType;
  title: string;
  position: { x: number; y: number; w: number; h: number };
  config: Record<string, any>;
  refresh_interval?: number; // in seconds
}

export type WidgetType = 
  | 'metric_card'
  | 'line_chart'
  | 'bar_chart'
  | 'pie_chart'
  | 'heatmap'
  | 'table'
  | 'gauge'
  | 'sparkline';
