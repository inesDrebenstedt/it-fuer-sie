import React from 'react';
import { FaPhone, FaEnvelope } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import './home.scss';
import LogoGreyhouse from '../../assets/pictures/LogoGreyhouse.png';

export const myEmail = "itfuersie" + String.fromCharCode(64) + "web.de";
export const businessEmail = "drebenstedt.it.services" + String.fromCharCode(64) + "gmail.com";
export const businessPhone = "+49 155 6970 5326";

function Home() {
	return (	
    <section id="home" className="home-section-container">
			<div className="home-section">
							<div 
							style={{
								maxWidth: '20%',
								display: 'flex',
								justifyContent: 'center',
							}}
							>
								<span>
										<img
											className="company-logo"
											src={LogoGreyhouse}
											alt="Logo von Drebenstedt IT Services"
											title="IT für Sie!"
											loading="lazy"
											decoding="async"
										/>
								</span>
							</div>
				<h1>IT-Hilfe für Computer, Smartphone & Co.</h1>

				<p className="phone-paragraph">
					<FaPhone className="fa-icon phone-icon" />
					{businessPhone}
				</p>


				<h3>
					Persönliche IT-Unterstützung in Offenbach und im Rhein-Main-Gebiet
				</h3>

				<p>
					Ich unterstütze Sie verständlich bei <br />
					Computer, Smartphone, Drucker,
					Datenschutz, künstlicher Intelligenz uvm. <br />
					in Offenbach und Umgebung.
				</p>
				<br />

				<div className="link-to-services">
					<Link to="/dienstleistungen" className="services-button home-link">
						Dienstleistungen ansehen
					</Link>
				</div>

				<br />
				{/* TODO
				<p className="phone-paragraph">
					<FaPhone className="fa-icon phone-icon" />
					015203475071
				</p>
				*/}
				<p className="email-paragraph">
					<FaEnvelope className="fa-icon mail-icon" />
					{myEmail}
				</p>

				<div>
					<Link to="/kontakt" className="go-to-contact-button home-link">
						Hier Kontakt aufnehmen
					</Link>
				</div>

			</div>
	</section>
	);
}

export default Home;