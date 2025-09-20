import { Platform } from 'react-native';

// Choose sensible defaults for local dev
// - Android emulator cannot reach localhost; use 10.0.2.2
// - iOS simulator can use localhost
// - For physical devices, set EXPO_PUBLIC_API_URL to your LAN IP (e.g., http://192.168.1.10:3000)
const DEFAULT_BASE_URL = Platform.select({
  android: 'http://10.0.2.2:3000',
  ios: 'http://localhost:3000',
  default: 'http://localhost:3000',
});

export const API_URL =
  process.env.EXPO_PUBLIC_API_URL?.trim() || DEFAULT_BASE_URL!;

export async function apiGet<T>(path: string): Promise<T> {
  const res = await fetch(`${API_URL}${path}`);
  if (!res.ok) {
    const text = await res.text().catch(() => '');
    throw new Error(`GET ${path} failed: ${res.status} ${text}`);
  }
  return (await res.json()) as T;
}

