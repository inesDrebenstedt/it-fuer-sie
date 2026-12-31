
import './App.css';
import Navbar from './components/Navbar/navbar';
import Footer from './components/Footer/footer';
import Seo from './components/Seo/seo';
import Home from './pages/Home/home';
import Services from './pages/Services/services';
import About from './pages/About/about';
import Pricing from './pages/Pricing/pricing';
import Contact from './pages/Contact/contact';
import Imprint from './pages/Imprint/imprint';
import GeneralTermsOfService from './pages/GeneralTermsOfService/gts';
import CaseStudies from './pages/CaseStudies/casestudies';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';

const routerBasename = (() => {
	const publicUrl = process.env.PUBLIC_URL;
	if (!publicUrl) return '/';

	try {
		return new URL(publicUrl, window.location.origin).pathname;
	} catch {
		return publicUrl;
	}
})();

function SeoPage({ children, title, description, path }) {
	return (
		<>
			<Seo title={title} description={description} path={path} />
			{children}
		</>
	);
}

function App() {
	return (
		<BrowserRouter basename={routerBasename}>
			<div className="App">
				<Navbar />
				<Routes>
					<Route
						path="/"
						element={
							<SeoPage
								title="IT für Sie – IT-Hilfe in Offenbach und im Rhein-Main-Gebiet"
								description="Persönliche, verständliche IT-Hilfe für Computer, Smartphone, Drucker, Datenschutz und Künstliche Intelligenz in Offenbach und im Rhein-Main-Gebiet."
								path="/"
							>
								<Home />
							</SeoPage>
						}
					/>
					<Route
						path="/dienstleistungen"
						element={
							<SeoPage
								title="IT-Dienstleistungen in Offenbach | IT für Sie"
								description="IT-Beratung, technische Hilfe, Datenschutz, KI-Nutzung und verständliche Schulungen für Computer, Smartphone, Drucker und digitale Geräte."
								path="/dienstleistungen"
							>
								<Services />
							</SeoPage>
						}
					/>
					<Route
						path="/ueber-mich"
						element={
							<SeoPage
								title="Über mich | IT-Beratung in Offenbach – IT für Sie"
								description="Lernen Sie Dr. Ines Wagner-Drebenstedt kennen: über 20 Jahre IT-Erfahrung, persönliche Beratung und verständliche Hilfe auf Augenhöhe."
								path="/ueber-mich"
							>
								<About />
							</SeoPage>
						}
					/>
					<Route
						path="/preise"
						element={
							<SeoPage
								title="Preise für IT-Hilfe in Offenbach | IT für Sie"
								description="Faire und transparente Preise für persönliche IT-Hilfe, Kennenlernen und Workshops in Offenbach und im Rhein-Main-Gebiet."
								path="/preise"
							>
								<Pricing />
							</SeoPage>
						}
					/>
					<Route
						path="/kontakt"
						element={
							<SeoPage
								title="Kontakt | Persönliche IT-Hilfe in Offenbach"
								description="Kontaktieren Sie IT für Sie für persönliche IT-Unterstützung in Offenbach und im Rhein-Main-Gebiet."
								path="/kontakt"
							>
								<Contact />
							</SeoPage>
						}
					/>
					<Route
						path="/impressum"
						element={
							<SeoPage
								title="Impressum | Drebenstedt IT Services"
								description="Impressum und Datenschutzerklärung von Drebenstedt IT Services – IT für Sie."
								path="/impressum"
							>
								<Imprint />
							</SeoPage>
						}
					/>
					<Route
						path="/agb"
						element={
							<SeoPage
								title="AGB | Drebenstedt IT Services"
								description="Allgemeine Geschäftsbedingungen für persönliche IT-Unterstützung und Beratung von Drebenstedt IT Services."
								path="/agb"
							>
								<GeneralTermsOfService />
							</SeoPage>
						}
					/>
					<Route
						path="/aus-meinem-alltag"
						element={
							<SeoPage
								title="IT-Projekte & Praxisbeispiele | IT für Sie"
								description="Praxisbeispiele für persönliche IT-Unterstützung bei Smartphone, Laptop, KI-Nutzung und Datenschutz."
								path="/aus-meinem-alltag"
							>
								<CaseStudies />
							</SeoPage>
						}
					/>
					<Route path="/case-studies" element={<Navigate to="/aus-meinem-alltag" replace />} />
					<Route path="*" element={<Navigate to="/" replace />} />
				</Routes>
				<Footer />
			</div>
		</BrowserRouter>
	);
}

export default App;
