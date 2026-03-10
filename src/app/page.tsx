// Gunakan path relatif yang sesuai dengan struktur folder Anda
import { Hero } from './(app)/(page)/Hero';
import { Services } from './(app)/(page)/Services';
import { WhyChooseUs } from './(app)/(page)/WhyChooseUse'; // Pastikan tidak ada 's' di akhir jika file-nya memang WhyChooseUse
import { Portfolio } from './(app)/(page)/Fortopolio';     // Pastikan 'F' kapital sesuai nama file/ Sesuai nama file di gambar Anda
import { Process } from './(app)/(page)/Process';
import { Testimonials } from './(app)/(page)/Testimonials';
import { CTA } from './(app)/(page)/CTA';
import { Footer } from './(app)/(page)/Footer';

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <Hero />
      <Services />
      <WhyChooseUs />
      <Portfolio />
      <Process />
      <Testimonials />
      <CTA />
      <Footer />
    </main>
  );
}