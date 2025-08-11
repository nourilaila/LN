import './globals.css';
import { Inter, Cormorant_Garamond, Noto_Kufi_Arabic, Amiri } from 'next/font/google';
import type { Metadata } from 'next';

// Preload fonts (client and server). These classes will be referenced in tailwind config.
const inter = Inter({ 
  subsets: ['latin'], 
  weight: ['400', '500', '600', '700'],
  variable: '--font-inter' 
});
const cormorant = Cormorant_Garamond({ 
  subsets: ['latin'], 
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-cormorant' 
});
const notoKufi = Noto_Kufi_Arabic({ 
  subsets: ['arabic'], 
  weight: ['400', '500', '600', '700'],
  variable: '--font-noto-kufi' 
});
const amiri = Amiri({ 
  subsets: ['arabic'], 
  weight: ['400', '700'],
  variable: '--font-amiri' 
});

export const metadata: Metadata = {
  title: {
    default: 'Laila Nouri',
    template: '%s – Laila Nouri'
  },
  description: 'Portfolio of interior designer Laila Nouri'
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html>
      <body className={`${inter.variable} ${cormorant.variable} ${notoKufi.variable} ${amiri.variable}`}>
        {children}
      </body>
    </html>
  );
}