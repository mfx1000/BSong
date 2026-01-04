import './globals.css';
import React from 'react';

export const metadata = {
  title: 'BelovedSong - Custom Songs from the Heart',
  description: 'Create custom songs for your loved ones',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Playfair+Display:wght@400;600;700&display=swap" rel="stylesheet" />
      </head>
      <body className="min-h-screen font-sans text-dark antialiased">{children}</body>
    </html>
  );
}
