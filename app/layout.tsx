import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'JurisFlow',
  description: 'Workspace técnico inicial do JurisFlow',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
