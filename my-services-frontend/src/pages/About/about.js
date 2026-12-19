import MyFace from '../../assets/MyFace.png'
import './about.scss'
import { FaLinkedin, FaGithub } from 'react-icons/fa';
import Button from '../../components/Button/button';

function About() {
	return (
		<section id="about" className="about-me-section">
			<h2 className="about-title">Über mich</h2>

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
				Hallo und herzlich Willkommen auf meiner Seite.<br></br>
				Mit meinen 20 Jahren Berufserfahrung verhelfe ich meinen Kunden
				in den Bereichen <br></br>
				Entwicklung, Optimierung und Coaching zu nachhaltigen Lösungen
				und bringe Mehrwert durch Methodik und Wissensvermittlung.

			</div>
			<div>
				Ich habe meinen Spaß daran, neue Technologien zu erlernen, Probleme zu beheben und Ideen
				in funktionierende Lösungen umzusetzen.
				<br></br>
				<br></br>
				<span style={{ fontWeight: 'bold' }}>
					Für ein Problem in der digitalen Welt gibt es meistens mehr als eine Lösung.<br></br>
					Lassen Sie uns zusammen herausfinden, welcher Lösungsweg für Sie der passende ist.
				</span>
				<br />
				<br />
				
				<div className="go-to-contact">
					<a href="#contact" style={{ color: '#fff', margin: '0 15px', textDecoration: 'none' }}>
						<Button type="submit" className="go-to-contact-button">
							Nehmen Sie unverbindlich Kontakt auf
						</Button>
					</a>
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
		</section>
	);
}

export default About;