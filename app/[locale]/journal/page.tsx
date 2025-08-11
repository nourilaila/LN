import Header from '@/components/Header';
import Footer from '@/components/Footer';

export default function JournalPage() {
  return (
    <>
      <Header />
      <main className="px-6 py-12 max-w-3xl mx-auto">
        <h1 className="text-3xl font-heading mb-6">Journal</h1>
        <p>Short essays on colour, process and travel references will appear here soon.</p>
      </main>
      <Footer />
    </>
  );
}