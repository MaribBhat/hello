
export interface Feed {
  created_at: string;
  entry_id: number;
  field1: string | null; // Nitrogen
  field2: string | null; // Phosphorus
  field3: string | null; // Potassium
  field4: string | null; // Moisture
  field5: string | null; // Temperature
  field6: string | null; // Humidity
}

export interface Channel {
  id: number;
  name: string;
  description: string;
  latitude: string;
  longitude: string;
  field1: string;
  field2: string;
  field3: string;
  field4: string;
  field5: string;
  field6: string;
  created_at: string;
  updated_at: string;
  last_entry_id: number;
}

export interface ThingSpeakData {
  channel: Channel;
  feeds: Feed[];
}

export interface SaffronSensorData {
  nitrogen: number;
  phosphorus: number;
  potassium: number;
  moisture: number;
  temperature: number;
  humidity: number;
  lastUpdate: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}
