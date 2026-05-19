import './globals.css';
import { Inter } from 'next/font/google';

const inter = Inter({ subsets: ['latin'] });

export const metadata = {
  title: 'AHC INTERIOR | Structural Engineering Consultancy',
  description: 'Practical structural engineering consultancy, inspections and design & construct support services for residential, commercial and mixed-use developments across Sydney and NSW.',
  icons: {
    icon: '/favicon.ico',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={inter.className}>
      <body className="antialiased">{children}</body>
    </html>
  );
}
