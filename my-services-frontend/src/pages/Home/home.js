import React from 'react';
import { FaPhone, FaEnvelope } from 'react-icons/fa';
import './home.scss';
import Button from '../../components/Button/button';

function Home() {
	return (
		<div>
			<div className="home-section">
				<h1>IT für Sie!</h1>
				<h2>Digitalberatung Dr. Ines Drebenstedt</h2>
				<br />
				<h3>Ihre Dienstleisterin für</h3> <br />

				<div className="link-to-services">
					<a href="#services" style={{ color: '#fff', margin: '0 15px', textDecoration: 'none' }}>
						< Button type="submit" className="services-button">
							Software, Planung, Umsetzung, Einrichtung, Handy & Computer
						</Button>
					</a>
				</div>

				<br />
				<p className="phone-paragraph">
					<FaPhone className="fa-icon phone-icon" />
					015203475071
				</p>
				<p className="email-paragraph">
					<FaEnvelope className="fa-icon mail-icon" />
					drebenstedt.it.services@gmail.com
				</p>

				<div>
					<a href="#contact" style={{ color: '#fff', margin: '0 15px', textDecoration: 'none' }}>
						< Button type="submit" className="go-to-contact-button">
							Zum Kontaktformular
						</Button>

					</a>
				</div>

			</div>
		</div>
	);
}

export default Home;