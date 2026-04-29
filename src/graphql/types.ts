// ==================== USER TYPES ====================
export interface User {
  id: string;
  email: string;
  fullName: string;
  role: 'PUBLIC' | 'RESEARCHER' | 'ADMIN';
  institution?: string;
  researchPurpose?: string;
  status: 'PENDING' | 'APPROVED' | 'REJECTED';
  createdAt: string;
  updatedAt: string;
}

export interface AuthPayload {
  token: string;
  user: User;
}

// ==================== ACCIDENT TYPES ====================
export interface Accident {
  id: string;
  date: string;
  time: string;
  timestamp: string;
  wilaya: string;
  commune?: string;
  location: string;
  latitude: number;
  longitude: number;
  roadType: 'HIGHWAY' | 'URBAN' | 'RURAL' | 'RESIDENTIAL';
  weather: 'CLEAR' | 'RAINY' | 'FOGGY' | 'CLOUDY' | 'WINDY';
  vehicleType: 'SEDAN' | 'TRUCK' | 'VAN' | 'MOTORCYCLE' | 'BUS' | 'OTHER';
  severity: 'MINOR' | 'MODERATE' | 'SEVERE' | 'CRITICAL';
  deaths: number;
  injuries: number;
  description?: string;
  createdAt: string;
  updatedAt: string;
}

export interface AccidentFilters {
  wilaya?: string;
  commune?: string;
  roadType?: string;
  weather?: string;
  severity?: string;
  vehicleType?: string;
  dateFrom?: string;
  dateTo?: string;
  limit?: number;
  offset?: number;
}

export interface AccidentStats {
  totalAccidents: number;
  totalDeaths: number;
  totalInjuries: number;
  byWilaya: WilayaStats[];
  byMonth: MonthlyStats[];
  byYear: YearlyStats[];
}

export interface WilayaStats {
  wilaya: string;
  accidents: number;
  deaths: number;
  injuries: number;
}

export interface MonthlyStats {
  month: string;
  year: number;
  accidents: number;
  deaths: number;
  injuries: number;
}

export interface YearlyStats {
  year: number;
  accidents: number;
  deaths: number;
  injuries: number;
}

// ==================== DATA REQUEST TYPES ====================
export interface DataRequest {
  id: string;
  researcher: User;
  requestMessage: string;
  status: 'PENDING' | 'APPROVED' | 'REJECTED';
  adminResponse?: string;
  createdAt: string;
  updatedAt: string;
}

// ==================== AI PREDICTION TYPES ====================
export interface AIPredictionInput {
  wilaya: string;
  commune?: string;
  dayOfWeek: string;
  timeOfDay: string;
  weather: string;
  roadCategory: string;
}

export interface AIPrediction {
  riskScore: number;
  confidence: number;
  riskLevel: 'LOW' | 'MODERATE' | 'HIGH';
  riskFactors: string[];
  hotspots: RiskHotspot[];
}

export interface RiskHotspot {
  name: string;
  latitude: number;
  longitude: number;
  risk: number;
}

// ==================== INPUT TYPES ====================
export interface LoginInput {
  email: string;
  password: string;
}

export interface SignupInput {
  email: string;
  password: string;
  fullName: string;
  institution: string;
  researchPurpose: string;
}

export interface CreateAccidentInput {
  date: string;
  time: string;
  wilaya: string;
  commune?: string;
  location: string;
  latitude: number;
  longitude: number;
  roadType: string;
  weather: string;
  vehicleType: string;
  severity: string;
  deaths: number;
  injuries: number;
  description?: string;
}

export interface UpdateAccidentInput {
  id: string;
  date?: string;
  time?: string;
  wilaya?: string;
  commune?: string;
  location?: string;
  latitude?: number;
  longitude?: number;
  roadType?: string;
  weather?: string;
  vehicleType?: string;
  severity?: string;
  deaths?: number;
  injuries?: number;
  description?: string;
}
