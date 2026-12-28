import './casestudies.scss';
import { Link } from 'react-router-dom';

{/* TODO
<Link
  to={`/case-studies/${study.slug}`}
  className="case-study-button"
>
  Fallstudie ansehen
</Link>
*/}


function CaseStudies() {
	const caseStudies = [
		{
			category: 'Smartphone',
			title: 'Einrichtung eines neuen ALDItalk Tarifs',
			description:
				'Passwortwiederherstellung, Klarheit über Vertragsunterlagen, Einrichtung, Datenübertragung und verständliche Einführung in wichtige Funktionen.',
			result: 'Der neue Tarif ist einsatzbereit und wird sicher genutzt.',
			duration: 'Ca. 1 Stunde',
			service: 'Privater IT-Support'
		},
		{
			category: 'Laptop',
			title: 'Fehlerbehebung beim Starten des Macbooks',
			description:
				'Analyse der Probleme bein Hochfahren, Korrektur + Einweisung.',
			result: 'Macbook fährt hoch wie es soll, keine Verwirrung mehr.',
			duration: 'Ca. 60 Minuten',
			service: 'Schulung & Support'
		},
		{
			category: 'KI',
			title: 'KI-Nutzung mit klaren Datenschutzregeln',
			description:
				'Auswahl einer passenden Anwendung und praktische Schulung zur sicheren Nutzung.',
			result: 'Die Kundin kann mit klaren Datenschutzrichtlinien ihr Druckerproblem selbständig beheben.',
			duration: 'Individuell',
			service: 'KI-Beratung'
		}
	];

	return (
		<main className="case-studies-page">
			<header className="case-studies-intro">
				<p className="case-studies-kicker">Praxisbeispiele</p>
				<h1>IT-Projekte & Ergebnisse</h1>
				<p>
					Praxisnahe Beispiele aus meiner persönlichen IT-Unterstützung. <br />
					Persönliche Daten werden nicht veröffentlicht.
				</p>
			</header>

			<div className="case-studies-grid">
				{caseStudies.map((study, index) => (
					<article className="case-study-card" key={index}>
						<p className="case-study-category">{study.category}</p>

						<h2>{study.title}</h2>

						<p className="case-study-description">
							{study.description}
						</p>

						<div className="case-study-result">
							<strong>Ergebnis</strong>
							<p>{study.result}</p>
						</div>

						<dl className="case-study-details">
							<div>
								<dt>Dauer</dt>
								<dd>{study.duration}</dd>
							</div>
							<div>
								<dt>Leistung</dt>
								<dd>{study.service}</dd>
							</div>
						</dl>
{/*
						<button type="button" className="case-study-button">
							<a
								href={`#case-study-${study.id}`}
								className="case-study-button"
							>
								Fallstudie ansehen
							</a>
						</button>
*/}
						
					</article>
				))}
			</div>
		</main>
	);
}

export default CaseStudies;