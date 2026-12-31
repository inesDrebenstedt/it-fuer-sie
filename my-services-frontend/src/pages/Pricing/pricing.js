import './pricing.scss';
import { Link } from 'react-router-dom';

function Pricing() {
	const plans = [
		{
			title: 'Kennenlernen',
			subtitle: 'Unverbindlich',
			price: 'Kostenlos',
			period: '10 Minuten',
			description: 'Wir besprechen Ihr Anliegen telefonisch, via Email oder per Video und finden heraus, welche Unterstützung für Sie passt.',
			features: [
				'Per Telefon, Email oder Video',
				'Einschätzung Ihres Bedarfs',
				'Empfehlung zum weiteren Vorgehen',
			],
		},
		{
			title: 'IT-Hilfe',
			subtitle: 'Für konkrete Anliegen',
			price: 'ab 80 € / h',
			period: (
				<>
					<span style={{ fontSize: '0.8em' }}>
						+20 € je weitere <br /> angefangene Viertelstunde
					</span>
					<br />
					zzgl. 30 € Anfahrtskosten
				</>
			),
			description: 'Persönliche Hilfe bei technischen Problemen und digitalen Geräten.',
			features: [
				'Hilfe vor Ort',
				'Einrichtung und Fehlersuche',
				'Verständliche Erklärung',
				'Unterstützung auf Augenhöhe',
			],
			featured: true,
		},
		{
			title: 'Workshop',
			subtitle: 'Individuell für Sie',
			price: 'ab 250 €',
			period: 'pro Termin, inkl. Anfahrtskosten',
			description: 'Ein persönliches Lernangebot zu KI, Datenschutz oder einem anderen Thema.',
			features: [
				'Ein Thema, auf Sie zugeschnitten',
				'Einzelperson oder kleine Gruppe',
				'Praxisorientierte Übungen',
				'Individueller Termin',
			],
		},
	];

	return (
		<section className="pricing-page" aria-labelledby="pricing-heading">
			<div className="pricing-intro">
				<p className="pricing-kicker">Leistungen & Preise</p>
				<h1 id="pricing-heading">Faire Hilfe, transparent erklärt</h1>
				<p>
					Wählen Sie den passenden Einstieg – oder vereinbaren Sie ein
					unverbindliches Kennenlernen.
				</p>
			</div>

			<div className="pricing-grid">
				{plans.map((plan) => (
					<article
						className={`pricing-card${plan.featured ? ' pricing-card-featured' : ''}`}
						key={plan.title}
					>
						{plan.featured && (
							<span className="pricing-badge">Empfohlen</span>
						)}

						<div className="pricing-card-header">
							<p className="pricing-subtitle">{plan.subtitle}</p>
							<h2>{plan.title}</h2>
							<p className="pricing-description">{plan.description}</p>
						</div>

						<div className="pricing-price">
							<strong>{plan.price}</strong>
							<span>{plan.period}</span>
						</div>

						<ul className="pricing-features">
							{plan.features.map((feature) => (
								<li key={feature}>
									<span aria-hidden="true">✓</span>
									{feature}
								</li>
							))}
						</ul>

						<Link className="pricing-button" to="/kontakt">
							Angebot anfragen
						</Link>
					</article>
				))}
			</div>

			<div className="pricing-assurance">
				<p>
					<strong>Vorab transparent:</strong> <br />
					Umfang, Dauer und mögliche
					Zusatzkosten werden vor Beginn kostenfrei & unverbindlich besprochen.
				</p>
				<p>
					<strong>Keine versteckten Kosten:</strong> <br />
					Zusätzliche Leistungen
					werden nur nach vorheriger Abstimmung durchgeführt.
				</p>
				<p>
					<strong>Versichertes, eingetragenes Gewerbe:</strong> <br />
					Mein Gewerbe ist ordnungsgemäß angemeldet und haftpflichtversichert.
				</p>
				<p>
					<strong>Zahlungsarten:</strong> <br />
					Vor Ort Barzahlung, <br /> Kartenzahlung,<br /> alles mit Beleg/Rechnung.
				</p>
			</div>
		</section>
	);
}

export default Pricing;