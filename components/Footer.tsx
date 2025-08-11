import Link from 'next/link';
import { useLocale } from 'next-intl';

export default function Footer() {
  const locale = useLocale();
  return (
    <footer className="mt-16 border-t border-bone-100 py-8 px-6 bg-sand-50">
      <div className="flex flex-col md:flex-row md:justify-between gap-4 text-sm">
        <div>
          <p>&copy; {new Date().getFullYear()} Laila Nouri.</p>
          <p>Based in Madrid — working across Morocco &amp; Europe.</p>
        </div>
        <nav className="flex gap-4">
          <Link href={`/${locale}/about`} className="hover:underline">About</Link>
          <Link href={`/${locale}/projects`} className="hover:underline">Projects</Link>
          <Link href={`/${locale}/journal`} className="hover:underline">Journal</Link>
          <Link href={`/${locale}/contact`} className="hover:underline">Contact</Link>
        </nav>
      </div>
    </footer>
  );
}