import './imprint.scss';
import { businessEmail, myEmail, businessPhone } from '../Home/home';

function Imprint() {
    return (
        <main className="imprint-page">
            <h1>Impressum</h1>

            <section aria-labelledby="provider-heading">
                <h2 id="provider-heading">Angaben gemäß § 5 DDG</h2>

                <p>
                    Drebenstedt IT Services<br />
                    Inhaberin: Dr. Ines Wagner-Drebenstedt
                </p>

                <address>
                    Innsbrucker Str. 22<br />
                    63073 Offenbach am Main
                </address>

                <p>
                    E-Mail: {myEmail}<br />
                    Telefon: {businessPhone}
                </p>
            </section>

            <section aria-labelledby="content-responsibility-heading">
                <h2 id="content-responsibility-heading">
                    Verantwortlich für den Inhalt
                </h2>

                <p>
                    Gemäß § 18 Abs. 2 MStV:<br />
                    Dr. Ines Wagner-Drebenstedt<br />
                    Innsbrucker Str. 22<br />
                    63073 Offenbach am Main<br />
                    E-Mail: {businessEmail}<br />
                    Telefon: {businessPhone}
                </p>
            </section>

            <section
                className="data-protection"
                aria-labelledby="privacy-heading"
            >
                <h2 id="privacy-heading">Datenschutzerklärung</h2>

                <p>
                    Der Schutz Ihrer personenbezogenen Daten ist uns wichtig.
                    Wir verarbeiten personenbezogene Daten ausschließlich im Rahmen
                    der Datenschutz-Grundverordnung (DSGVO) und der geltenden
                    deutschen Datenschutzgesetze.
                </p>

                <h3>Verantwortlicher</h3>
                <p>
                    Dr. Ines Wagner-Drebenstedt<br />
                    Drebenstedt IT Services<br />
                    Innsbrucker Str. 22<br />
                    63073 Offenbach am Main<br />
                    E-Mail: {businessEmail}<br />
                    Telefon: {businessPhone}
                </p>

                <h3>Zwecke der Datenverarbeitung</h3>
                <p>
                    Wir verarbeiten personenbezogene Daten insbesondere zur
                    Bereitstellung dieser Website, zur Beantwortung von Anfragen,
                    zur Terminabwicklung, zur Vertragserfüllung und zur Erfüllung
                    gesetzlicher Buchhaltungs- und Aufbewahrungspflichten.
                </p>

                <h3>Verarbeitete Daten</h3>
                <p>
                    Je nach Anlass können insbesondere folgende Daten verarbeitet werden:
                </p>

                <ul>
                    <li>Name</li>
                    <li>E-Mail-Adresse</li>
                    <li>Telefonnummer</li>
                    <li>Inhalt der Nachricht</li>
                    <li>Termin- und Buchungsdaten</li>
                    <li>Rechnungs- und Vertragsdaten</li>
                    <li>
                        Technische Daten beim Websiteaufruf, insbesondere IP-Adresse,
                        Uhrzeit, Browserinformationen und aufgerufene Seiten
                    </li>
                </ul>

                <h3>Rechtsgrundlagen</h3>
                <ul>
                    <li>
                        Art. 6 Abs. 1 lit. b DSGVO für Anfragen, Terminbuchungen,
                        Vertragsvorbereitung und Vertragserfüllung
                    </li>
                    <li>
                        Art. 6 Abs. 1 lit. c DSGVO für gesetzliche
                        Buchhaltungs- und Aufbewahrungspflichten
                    </li>
                    <li>
                        Art. 6 Abs. 1 lit. f DSGVO für die technische Bereitstellung
                        der Website und zur Wahrung berechtigter Interessen
                    </li>
                    <li>
                        Art. 6 Abs. 1 lit. a DSGVO bei einer gesonderten Einwilligung
                    </li>
                </ul>

                <h3>Empfänger personenbezogener Daten</h3>
                <p>
                    Zur Vertragsabwicklung und Verwaltung werden personenbezogene Daten
                    nur an notwendige Empfänger weitergegeben. Dazu können je nach
                    Vorgang gehören:
                </p>

                <ul>
                    <li>Hosting- und IT-Dienstleister</li>
                    <li>Zahlungsdienstleister, sofern tatsächlich eingesetzt</li>
                    <li>Steuerberater und Buchhaltungsdienstleister</li>
                    <li>Rechtsvertretung oder zuständige Gerichte bei Rechtsstreitigkeiten</li>
                    <li>
                        Auftragsverarbeiter wie Buchungs-, E-Mail- oder
                        Kommunikationsdienstleister
                    </li>
                </ul>

                <h3>Hosting und Serverdaten</h3>
                <p>
                    Beim Aufruf dieser Website können technisch erforderliche Daten
                    in Serverprotokollen verarbeitet werden. Dazu zählen insbesondere
                    die IP-Adresse, der Zeitpunkt des Zugriffs, die aufgerufene Seite,
                    der verwendete Browser sowie der HTTP-Statuscode.
                </p>

                <p>
                    Die Verarbeitung erfolgt zur Bereitstellung der Website, zur
                    Sicherheitskontrolle und zur Fehleranalyse auf Grundlage von
                    Art. 6 Abs. 1 lit. f DSGVO.
                </p>

                <h3>E-Mail- und Kontaktanfragen</h3>
                <p>
                    Wenn Sie uns per E-Mail oder über ein Kontaktformular kontaktieren,
                    werden Ihre Angaben einschließlich der übermittelten Kontaktdaten
                    zur Bearbeitung der Anfrage und für mögliche Anschlussfragen
                    verarbeitet.
                </p>

                <p>
                    Die Verarbeitung erfolgt auf Grundlage von Art. 6 Abs. 1 lit. b
                    bzw. lit. f DSGVO. Die Daten werden gelöscht, sobald die Anfrage
                    vollständig bearbeitet wurde und keine gesetzlichen
                    Aufbewahrungspflichten oder berechtigten Nachweispflichten bestehen.
                </p>

                <section
                    className="legal-section"
                    aria-labelledby="calcom-heading"
                >
                    <h3 id="calcom-heading">
                        Terminbuchung über Cal.com
                    </h3>

                    <p>
                        Für die Online-Terminvereinbarung nutzen wir Cal.com.
                        Dabei werden insbesondere Name, E-Mail-Adresse,
                        gegebenenfalls Telefonnummer, gewünschter Termin,
                        Terminart und freiwillige Nachrichten verarbeitet.
                    </p>

                    <p>
                        Die Verarbeitung erfolgt zur Bearbeitung Ihrer Terminanfrage,
                        zur Terminabwicklung und zur Durchführung vorvertraglicher
                        Maßnahmen gemäß Art. 6 Abs. 1 lit. b DSGVO.
                    </p>

                    <p>
                        Anbieter ist Cal.com, Inc. Je nach Vertrag, Infrastruktur und
                        Einstellungen können Daten in Drittstaaten verarbeitet werden,
                        insbesondere in den USA. Eine Übermittlung erfolgt nur, wenn
                        die Voraussetzungen der DSGVO erfüllt sind, insbesondere
                        eine Angemessenheitsentscheidung nach Art. 45 DSGVO oder
                        geeignete Garantien nach Art. 46 DSGVO.
                    </p>

                    <p>
                        Sie können Termine über den jeweiligen Stornierungs- oder
                        Aktionslink in Ihrer Buchungsbestätigung verwalten.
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
                                Technische Dokumentation zur Stornierung einer Buchung
                            </a>
                        </li>
                        <li>
                            Datenschutzkontakt:
                            {' '}
                            <a href="mailto:privacy@cal.com">
                                privacy@cal.com
                            </a>
                        </li>
                    </ul>
                </section>

                <section
                    className="data-protection user-rights"
                    aria-labelledby="rights-heading"
                >
                    <h3 id="rights-heading">
                        Ihre Rechte
                    </h3>

                    <ul>
                        <li>
                            Recht auf Auskunft über verarbeitete personenbezogene Daten
                        </li>
                        <li>Recht auf Berichtigung unrichtiger Daten</li>
                        <li>Recht auf Löschung der Daten</li>
                        <li>Recht auf Einschränkung der Verarbeitung</li>
                        <li>Recht auf Datenübertragbarkeit</li>
                        <li>Recht auf Widerspruch gegen die Verarbeitung</li>
                        <li>
                            Recht auf Widerruf einer bereits erteilten Einwilligung
                        </li>
                        <li>
                            Recht auf Beschwerde bei einer zuständigen
                            Datenschutzaufsichtsbehörde
                        </li>
                    </ul>

                    <p>
                        Bei Fragen zu Ihren Rechten wenden Sie sich an:
                        {' '}
                        <a href={`mailto:${businessEmail}`}>
                            {businessEmail}
                        </a>
                    </p>
                </section>

                <h3>Speicherdauer</h3>

                <p>
                    Personenbezogene Daten werden nur so lange gespeichert, wie dies
                    für den jeweiligen Verarbeitungszweck erforderlich ist oder
                    gesetzliche Aufbewahrungspflichten bestehen.
                </p>

                <h4>Kontaktanfragen</h4>
                <p>
                    Anfragen werden für die Dauer der Bearbeitung und danach nur so
                    lange gespeichert, wie dies für Rückfragen, Nachweiszwecke oder
                    gesetzliche Aufbewahrungsfristen erforderlich ist.
                </p>

                <h4>Terminbuchungen</h4>
                <p>
                    Termin- und Kontaktdaten werden für die Terminabwicklung sowie
                    etwaige Vertrags- oder Nachweispflichten gespeichert und
                    anschließend gelöscht oder anonymisiert.
                </p>

                <h4>Rechnungs- und Steuerunterlagen</h4>
                <p>
                    Rechnungen, Buchungsbelege und steuerrelevante Unterlagen werden
                    nach den jeweils geltenden handels- und steuerrechtlichen
                    Aufbewahrungsfristen gespeichert.
                </p>

                <h4>Daten aus Einwilligungen</h4>
                <p>
                    Daten, die ausschließlich auf Grundlage einer Einwilligung
                    verarbeitet werden, werden bis zum Widerruf oder Wegfall des
                    Verarbeitungszwecks gespeichert.
                </p>

                <h3>Cookies</h3>
                <p>
                    Diese Website verwendet einen technisch notwendigen
                    Zustimmungs-Cookie. Der Cookie speichert, ob die
                    Cookie-Information bestätigt wurde. Die Speicherdauer beträgt
                    bis zu 365 Tage.
                </p>

                <p>
                    Die Information kann jederzeit durch Löschen des Browser-Cookies
                    zurückgesetzt werden.
                </p>

                <h3>Zuständige Aufsichtsbehörde</h3>
                <p>
                    Sie haben das Recht, sich bei einer zuständigen Datenschutz-
                    aufsichtsbehörde zu beschweren. Die für Ihren Wohnsitz oder
                    Ihre Tätigkeit zuständige Behörde kann über die Website der
                    Landesdatenschutzkonferenz ermittelt werden:
                    {' '}
                    <a
                        href="https://www.datenschutzkonferenz-online.de/"
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        Datenschutzaufsichtsbehörden in Deutschland
                    </a>
                </p>

                <p>
                    Stand: 20. Dezember 2026
                </p>
            </section>
        </main>
    );
}

export default Imprint;