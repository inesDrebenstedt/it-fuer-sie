import './imprint.scss';
import { businessEmail, myEmail, businessPhone } from '../Home/home';

function Imprint() {
	return (
		<div className="imprint-page">
			<h1>Impressum</h1>
			<p>Angaben gemäß § 5 TMG:</p>
			<p>
				Dr. Ines Wagner-Drebenstedt<br />
				Innsbrucker Str. 22<br />
				63073 Offenbach am Main<br />
			</p>
			<p>Kontakt:<br />
				E-Mail: {myEmail} <br />
				Telefon: {businessPhone}<br />
			</p>
							<br />
			<p>
				<h5>Verantwortlich für den Inhalt nach § 55 Abs. 2 RStV:</h5>

				Dr. Ines Wagner-Drebenstedt<br />
				Innsbrucker Str. 22<br />
				63073 Offenbach am Main<br />
				E-Mail: {businessEmail} <br />
				Telefon: {businessPhone}<br />
			</p>

			<div>
				<br />
				<h2>Datenschutzerklärung</h2>

			</div>
			<div className="data-protection">
				<div>
					Die Verarbeitung personenbezogener Daten erfolgt gemäß der Datenschutz-Grundverordnung (DSGVO) und den geltenden nationalen Datenschutzbestimmungen.<br />
					<br />
					<h4>Für die Datenverarbeitung auf dieser Webseite ist verantwortlich (Datenschutzbeauftragte):</h4><br />
					<br />
					Dr. Ines Wagner-Drebenstedt<br />
					Innsbrucker Str. 22<br />
					63073 Offenbach am Main<br />
					<br />
					<br />
					<h4>Kontaktdaten des Seitenbetreibers & der Datenschutz-Verantwortlichen:</h4><br />
					E-Mail: drebenstedt.it.services@gmail.com<br />
					<br />
					<br />
					Die Zwecke, für die Daten auf dieser Webseite verarbeitet werden:<br />
					Zurverfügungstellung der angebotenen Dienstleistungen, des Onlineangebotes, sowie seiner Funktionen und Inhalte.<br />
					Korrespondenz mit Nutzern zum Zwecke der Vertragsabwicklung und Beantwortung von Anfragen.<br />
					<br />

					Ihre Daten werden im Zuge der Vertragserfüllung vertraulich behandelt und nur dann an Dritte weitergegeben, 
					wenn dies zur Erfüllung des Vertrages notwendig ist (z.B. Kartenzahlungsanbieter, Steuerberater, Buchhaltung).<br />
					oder im Falle von Rechtsstreitigkeiten an unsere Rechtsvertretung bzw. das zuständige Gericht.<br />
					<br />
					Die Absicht, Ihre Daten ins Ausland zu übertragen besteht nicht.<br />
				</div>
				
				<div>
					<h3>
						
					</h3>
					<div>
						Für die Online-Terminvereinbarung nutze ich den Dienst Cal.com der Cal.com, Inc., USA.<br />

						Bei einer Terminbuchung werden die von Ihnen eingegebenen personenbezogenen Daten (insbesondere Name, E-Mail-Adresse, Telefonnummer, Terminangaben und freiwillige Nachrichten) verarbeitet.
						KI, SMS, Video und Zahlungsabwicklung werden dafür nicht verwendet.<br />
						Die Verarbeitung (Verarbeitungsorte: Überwiegend USA, teilweise Vereinigtes Königreich und Irland.) erfolgt zur Bearbeitung Ihrer Terminanfrage und zur Durchführung vorvertraglicher Maßnahmen gemäß Art. 6 Abs. 1 lit. b DSGVO.<br />
						Cal.com verarbeitet diese Daten in unserem Auftrag auf Grundlage eines Auftragsverarbeitungsvertrags gemäß Art. 28 DSGVO.<br />
						Eine Übermittlung personenbezogener Daten in die USA erfolgt auf Grundlage des EU-US Data Privacy Framework (Angemessenheitsbeschluss gemäß Art. 45 DSGVO). <br />
					</div>
					<div>
						Besondere Funktionen: .<br />
					</div>
				</div>

				<div className='data-protection user-rights'>

					<h3>Welche Rechte stehen Ihnen zu, wenn ich Ihre Daten verarbeite?</h3>
					<ul>
						<li>Recht auf Auskunft</li>
						<li>Recht auf Berichtigung</li>
						<li>Recht auf Löschung</li>
						<li>Recht auf Einschränkung der Verarbeitung</li>
						<li>Recht auf Datenübertragbarkeit</li>
						<li>Widerspruchsrecht</li>
						<li>Recht auf Widerruf der Einwilligung</li>
						<li>Beschwerderecht bei der Aufsichtsbehörde</li>
					</ul>
				</div>

				<h4> Die Dauer der Speicherung Ihrer Daten erfolgt nach DSGVO (Art. 5 Abs. 1 lit. e) für folgende Zwecke:</h4>
				<ol>
					<li>Vertragserfüllung / Geschäftsbeziehung </li>
					<ul className="sub-list">
						<li>Daten werden solange gespeichert, wie der Vertrag aktiv ist.</li>
						<li>Beispiel: Kundendaten für Lieferungen, Rechnungen etc.</li>
					</ul>

					<li>Aufbewahrungspflichten nach Handels- und Steuerrecht nach § 257 HGB, § 147 AO</li>
					<ul className="sub-list">
						<li>10 Jahre für Buchungsbelege, Rechnungen, Geschäftskorrespondenz</li>
						<li>6 Jahre für empfangene Handelsbriefe</li>
					</ul>

					<li>Rechtliche Ansprüche / Gewährleistung bsetehen für</li>
					<ul className="sub-list">
						<li>die Vertragserfüllung</li>
						<li>2 Jahre lang für Mängel, fehlerhafte Abrechnung</li>
						<li>Steuer-/Buchhaltungspflichten</li>
						<li>Marketing / Newsletter,
							solange Einwilligung besteht oder bis Widerruf → maximal notwendig für den Zweck.</li>
					</ul>

					<li>Aufbewahrungspflichten nach Handels- und Steuerrecht </li>
					<ul className="sub-list">
						<li>10 Jahre für Buchungsbelege, Rechnungen, Geschäftskorrespondenz</li>
						<li>6 Jahre für empfangene Handelsbriefe</li>
					</ul>


					Einwilligung

					Wenn die Daten nur auf Basis einer Einwilligung gespeichert werden,
					endet die Speicherung, sobald die Einwilligung widerrufen wird.
				</ol>


			</div>
		</div>
	);
}
export default Imprint;