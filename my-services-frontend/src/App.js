
import './App.css';
import Navbar from './components/Navbar/navbar';
import Home from './pages/Home/home';
import Services from './pages/Services/services';
import About from './pages/About/about';
import Pricing from './pages/Pricing/pricing';
import Contact from './pages/Contact/contact';
import Imprint from './pages/Imprint/imprint';
import GeneralTermsOfService from './pages/GeneralTermsOfService/gts';
import Footer from './components/Footer/footer';

function App() {
	return (
		<div className="App">
			<Navbar />

			<section id="home" className="home-section">
				< Home />
			</section>

			<section id="services" className="section">
				<Services />
			</section>

			<section id="about" className="section">
				<About />
			</section>

			<section id="pricing" className="section">
				<Pricing />
			</section>

			<section id="contact" className="section">
				<Contact />
			</section>

			<section id="imprint" className="section">
				<Imprint />
			</section>

			<section id="gts" className="section">
				<GeneralTermsOfService />
			</section>
			<Footer />
		</div>
	);
}

export default App;
