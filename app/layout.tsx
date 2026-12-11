import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = { title: 'Vitacare Global | Trusted Hearts, Caring Hands', description: 'Home health care, medical escort and travel nursing care, and Vita Scrub & Style.' };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en"><body>{children}</body></html>; }
