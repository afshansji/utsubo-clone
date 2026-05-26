import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Utsubo - Embark on New Frontiers of Digital Experiences',
  description:
    'Technology-First Creative Studio specializing in real-time 3D experiences, interactive installations, and WebGPU.',
  openGraph: {
    title: 'Utsubo - Embark on New Frontiers of Digital Experiences',
    description:
      'Technology-First Creative Studio specializing in real-time 3D experiences, interactive installations, and WebGPU.',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-background text-foreground antialiased">
        {children}
      </body>
    </html>
  );
}
