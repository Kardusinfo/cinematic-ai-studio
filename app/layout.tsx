import type {Metadata} from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Cinematic AI Studio',
  description: 'AI-powered movie manager and prompt builder',
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en" className="dark">
      <body className="antialiased font-sans text-foreground bg-background transition-colors duration-300" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
