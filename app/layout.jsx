import './globals.css';
import { Inter } from 'next/font/google';
import Providers from '@/components/Providers';
import ScrollProgress from '@/components/ScrollProgress';

const inter = Inter({ subsets: ['latin'] });

export const metadata = {
  title: 'Real Estate Management System',
  description: 'Find your dream property with our professional real estate management system.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: `
          try {
            var t = localStorage.getItem('ef-theme');
            var sys = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
            if ((t || sys) === 'dark') document.documentElement.classList.add('dark');
          } catch(e) {}
        `}} />
      </head>
      <body className={`${inter.className} min-h-screen flex flex-col`} suppressHydrationWarning>
        <ScrollProgress />
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
