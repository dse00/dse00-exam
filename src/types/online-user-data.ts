export type OnlineUserDataType = {
  total_count: number;
  last_hour: number;
  cached: CachedData;
  load_time: LoadTime;
  pages: Page[];
  pins: Pin[];
  devices: DeviceData;
  device_history: DeviceHistory[];
  arrivals: { values: Arrival[] };
  countries: { values: Country[] };
  os: { values: OS[] };
};

type CachedData = {
  load_time: number;
  devices: number;
  deviceshist: number;
  referrers: number;
  countries: number;
  oses: number;
};

type LoadTime = {
  avg: number;
  min: number;
  max: number;
};

type Page = {
  id: string;
  count: number;
  title: string;
  url: string;
};

type Pin = {
  lat: number;
  lon: number;
  city: string | null;
  country: string;
  country_code: string;
  time: number;
};

type DeviceData = {
  desktop: number;
  mobile: number;
};

type DeviceHistory = {
  date_key: string;
  desktop: number;
  mobile: number;
};

type Arrival = {
  name: string;
  y: number;
};

type Country = {
  name: string;
  y: number;
};

type OS = {
  name: string;
  y: number;
};
