import MyFace from '../../assets/pictures/MyFace.png'
import './about.scss'
import { FaLinkedin, FaGithub } from 'react-icons/fa';
import { Link } from 'react-router-dom';

function About() {
	return (
		<div className="about-page-container">
			<section id="about" className="about-me-section">
				{/*	
				<h1 className="about-title">Über mich</h1>
				 */}

				<div style={{
					fontWeight: 'bold',
					fontSize: '1.2em',
					display: 'flex',
					justifyContent: 'center',
				}}>
					<span>
						<a href="https://inesdrebenstedt.github.io/aboutmepage" target="_blank" rel="noopener noreferrer">
							<img
								className="about-profile-image"
								src={MyFace}
								alt="Portrait von Ines Wagner-Drebenstedt"
								title="Dr. Ines Wagner-Drebenstedt"
								loading="lazy"
								decoding="async"
							/>
						</a>
					</span>
				</div>
				<div className="self-description">
					<h2>Herzlich willkommen!</h2>

					<div className="about-block">
						<p>Schön, dass Sie da sind!</p></div>

					<div className="about-block">
						<p>
							Seit über 20 Jahren beschäftige ich mich beruflich mit IT und Technik.
							Meine Erfahrung reicht von der Softwareentwicklung über die IT-Administration bis hin zu Coaching und IT-Sicherheit.
						</p></div>
					<div className="about-block">
						<p>
							Als ehrenamtliche IT-Beraterin in Frankfurt am Main (u.a. in der Henry und Emma-Budge Stiftung) konnte ich seit 2022 vielen Menschen,
							darunter vielen Seniorinnen und Senioren, bei der Lösung ihrer technischen Probleme unterstützen. <br />
							Damit konnte ich ihnen helfen, die digitale Welt besser zu verstehen.
						</p></div>

					<div className="about-block">
						<p>
							Gerne helfe ich Ihnen bei den kleinen und großen Problemen des digitalen Alltags:
							zum Beispiel wenn der Computer nicht richtig funktioniert, das WLAN Probleme macht,
							der Drucker streikt oder das Smartphone Fragen aufwirft.
						</p></div>

					<div className="about-block">
						<p>
							Ich erkläre Ihnen verständlich, was zu tun ist, nehme mir Zeit für Ihre Fragen
							und suche gemeinsam mit Ihnen nach einer passenden Lösung.
						</p></div>

					<div className="about-block">
						<p>
							Denn Technik soll den Alltag erleichtern – und nicht unnötig kompliziert machen.
						</p>
					</div>
					<div className="about-block-call-to-action">
						<br></br>
						<br></br>
						<span style={{ fontWeight: 'bold' }}>
							Für ein Problem in der digitalen Welt gibt es meistens mehr als eine Lösung.<br></br>
							Lassen Sie uns zusammen herausfinden, welcher Lösungsweg für Sie der passende ist.
						</span>
						<br />
						<br />

						<div className="go-to-contact">
							<Link to="/kontakt" className="go-to-contact-button" style={{ margin: '0 15px' }}>
								Nehmen Sie unverbindlich Kontakt auf
							</Link>
						</div>
						<br />
						<br />

						<div className="icon-section">
							<a target="_blank" rel='noreferrer' href='https://www.linkedin.com/in/idrebenstedt/' className="icon-space">
								<span>
									<FaLinkedin size={40} />
								</span>
							</a>

							<a target="_blank" rel='noreferrer' href='https://github.com/inesDrebenstedt' className="icon-space">
								<span>
									<FaGithub size={40} />
								</span>
							</a>
						</div>
					</div>
				</div>

			</section>
		</div>

	);
}

export default About;