import { useLenis } from './hooks/useLenis';
import Navbar from './components/Navbar';
import WhatsAppButton from './components/WhatsAppButton';
import Footer from './components/Footer';
import Hero from './sections/Hero';
import Transformacoes from './sections/Transformacoes';
import Pilares from './sections/Pilares';
import Sobre from './sections/Sobre';
import Tratamentos from './sections/Tratamentos';
import CTAIntermediario from './sections/CTAIntermediario';
import Depoimentos from './sections/Depoimentos';

function App() {
  useLenis();

  return (
    <div className="relative">
      <Navbar />
      <main>
        <Hero />
        <Transformacoes />
        <Pilares />
        <Sobre />
        <Tratamentos />
        <CTAIntermediario />
        <Depoimentos />
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}

export default App;
