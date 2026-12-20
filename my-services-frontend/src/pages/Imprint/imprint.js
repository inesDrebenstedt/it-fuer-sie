import './imprint.scss';
import { businessEmail, myEmail, businessPhone } from '../Home/home';

function Imprint() {
	return (
		<div className="imprint-page">
			<h1>Impressum</h1>
			<p>Angaben gemäß § 5 DDG:</p>

			<h2>Anbieterin</h2>
			<p>
				Drebenstedt IT Services<br />
				Inhaberin: Dr. Ines Wagner-Drebenstedt
			</p>
			<p>
				Innsbrucker Str. 22<br />
				63073 Offenbach am Main<br />
			</p>
			<p>Kontakt:<br />
				E-Mail für Anfragen: {myEmail} <br />
				Telefon für Anfragen: {businessPhone}<br />
			</p>
			<br />
			<p>
				<h5>Verantwortlich für den Inhalt dieser Webseite gemäß § 18 Abs. 2 MStV:</h5>

				Dr. Ines Wagner-Drebenstedt<br />
				Innsbrucker Str. 22<br />
				63073 Offenbach am Main<br />
				E-Mail: {businessEmail} <br />
				Telefon: {businessPhone}<br />
			</p>


			<div className="data-protection">
				<div>

					<h2>Datenschutzerklärung</h2>

				</div>
				<div>
					Die Verarbeitung personenbezogener Daten erfolgt gemäß der Datenschutz-Grundverordnung (DSGVO) und den geltenden nationalen Datenschutzbestimmungen.<br />

					<h4>Verantwortliche für die Datenverarbeitung:</h4>

					<p>
						Dr. Ines Wagner-Drebenstedt
						Innsbrucker Str. 22
						63073 Offenbach am Main
					</p>

					<h4>Kontaktdaten der Seitenbetreiberin:</h4>
					<p>
						E-Mail: {businessEmail}
					</p>

					<p>
						Telefon: {businessPhone}
					</p>

					<p>
						Die Zwecke, für die Daten auf dieser Webseite verarbeitet werden:
						Zurverfügungstellung der angebotenen Dienstleistungen, des Onlineangebotes, sowie seiner Funktionen und Inhalte.<br />
						Korrespondenz mit Nutzern zum Zwecke der Vertragsabwicklung und Beantwortung von Anfragen.
					</p>
					Die Zwecke, für die Daten auf dieser Webseite verarbeitet werden:
					Zurverfügungstellung der angebotenen Dienstleistungen, des Onlineangebotes, sowie seiner Funktionen und Inhalte.<br />
					Korrespondenz mit Nutzern zum Zwecke der Vertragsabwicklung und Beantwortung von Anfragen.
					<p>
						Ihre Daten werden im Zuge der Vertragserfüllung vertraulich behandelt und nur dann an Dritte weitergegeben,
						wenn dies zur Erfüllung des Vertrages notwendig ist (z.B. Kartenzahlungsanbieter, Steuerberater, Buchhaltung).<br />
						oder im Falle von Rechtsstreitigkeiten an unsere Rechtsvertretung bzw. das zuständige Gericht.
					</p>
					<p>
						Bei der Terminbuchung werden Daten in die vom Anbieter vorgesehenen
						Verarbeitungsstandorte übermittelt, insbesondere in die USA und gegebenenfalls
						das Vereinigte Königreich oder Irland.
					</p>


					<p>
						Die Übermittlung in Staaten außerhalb der Europäischen Union erfolgt nur,
						wenn die gesetzlichen Voraussetzungen erfüllt sind. Bei der Übermittlung in
						die USA ist auf Grundlage des EU-US Data Privacy Framework eine Angemessenheit
						nach Art. 45 DSGVO vorgesehen.
					</p>

				</div>

				<div>
					<h3>

					</h3>
					<div>
						<section className="legal-section" aria-labelledby="calcom-heading">
							<h3 id="calcom-heading">Terminbuchung über Cal.com</h3>

							<p>
								Durch die Buchung werden Name, E-Mail-Adresse, gegebenenfalls Telefonnummer,
								Terminangaben und freiwillige Nachrichten an Cal.com übermittelt.
								Einzelheiten finden Sie in der{" "}
								<a href="#imprint">Datenschutzerklärung</a>.
							</p>

							<p>
								Für die Online-Terminvereinbarung nutzen wir Cal.com.
								Dabei werden insbesondere Name, E-Mail-Adresse, Telefonnummer,
								gewünschter Termin und freiwillige Nachrichten verarbeitet.
							</p>

							<p>
								Die Verarbeitung erfolgt zur Bearbeitung Ihrer Terminanfrage
								und zur Durchführung vorvertraglicher Maßnahmen gemäß
								Art. 6 Abs. 1 lit. b DSGVO.
							</p>

							<p>
								Anbieter: Cal.com, Inc., USA, gegebenenfalls mit weiteren
								Verarbeitungsorten in Großbritannien und Irland.
							</p>

							<p>Weitere Informationen zu Cal.com:</p>

							<ul>
								<li>
									<a
										href="https://cal.com/privacy"
										target="_blank"
										rel="noopener noreferrer"
									>
										Cal.com Privacy Policy
									</a>
								</li>
								<li>
									<a
										href="https://cal.com/dpa"
										target="_blank"
										rel="noopener noreferrer"
									>
										Cal.com DPA
									</a>
								</li>
								<li>
									<a
										href="https://trust.cal.com/subprocessors"
										target="_blank"
										rel="noopener noreferrer"
									>
										Cal.com-Unterauftragnehmer
									</a>
								</li>
								<li>
									<a
										href="https://cal.com/docs/api-reference/v2/bookings/cancel-a-booking"
										target="_blank"
										rel="noopener noreferrer"
									>
										Cal.com-Buchung stornieren
									</a>
								</li>
								<li>
									Datenschutzkontakt: <a href="mailto:privacy@cal.com">privacy@cal.com</a>
								</li>
							</ul>
						</section>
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

				<h3>Speicherdauer</h3>

				<p>
					Personenbezogene Daten werden nur so lange gespeichert, wie dies für
					die Bearbeitung der jeweiligen Anfrage oder für eine bestehende
					Geschäftsbeziehung erforderlich ist. Danach werden sie gelöscht,
					sofern keine gesetzlichen Aufbewahrungspflichten entgegenstehen.
				</p>

				<h4>Kontaktanfragen</h4>
				<p>
					Anfragen werden für die Dauer der Bearbeitung und danach nur so lange
					gespeichert, wie dies für Rückfragen, Nachweiszwecke oder gesetzliche
					Aufbewahrungspflichten erforderlich ist.
				</p>

				<h4>Terminbuchungen</h4>
				<p>
					Termin- und Kontaktdaten werden für die Terminabwicklung sowie etwaige
					Vertrags- oder Nachweispflichten gespeichert und danach gelöscht, sobald
					der Zweck entfällt.
				</p>

				<h4>Rechnungs- und Steuerunterlagen</h4>
				<p>
					Rechnungen, Buchungsbelege und steuerrelevante Unterlagen werden nach den
					jeweiligen handels- und steuerrechtlichen Aufbewahrungsfristen gespeichert.
				</p>

				<h4>Daten aus Einwilligungen</h4>
				<p>
					Daten, die ausschließlich auf Grundlage einer Einwilligung verarbeitet
					werden, werden bis zum Widerruf oder Wegfall des Zwecks gespeichert.
				</p>
			</div>
		</div>
	);
}
export default Imprint;