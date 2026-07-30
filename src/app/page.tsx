import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';

export default function Home() {
  return (
    <main className="min-h-screen bg-[#080a0f] text-white">
      <Navbar />
      <Hero />
      {/* Aqui iremos adicionar as restantes secções */}
    </main>
  );
}