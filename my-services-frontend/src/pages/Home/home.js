import React from 'react';
import { FaPhone, FaEnvelope } from 'react-icons/fa';
import './home.scss';
import Button from '../../components/Button/button';
import LogoGreyhouse from '../../assets/pictures/LogoGreyhouse.png';

export const myEmail = "itfuersie" + String.fromCharCode(64) + "web.de";
export const businessEmail = "drebenstedt.it.services" + String.fromCharCode(64) + "gmail.com";
export const businessPhone = "+49 155 6970 5326";

function Home() {
	return (
		<div>
			<div className="home-section">
							<div style={{
								maxWidth: '20%',
								display: 'flex',
								justifyContent: 'center',
							}}>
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
				<h2>IT-Hilfe für Computer, Smartphone & Co.</h2>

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
					<a href="#services" className="home-link">
						{/*
						 <Button
							type="submit"
							className="services-button"
						>
							Einrichtung, Benutzerführung,
							<br /> Handy, Computer, Drucker & Co. <br />
							Künstliche Intelligenz im Alltag, Datenschutz
						</Button>
						  */}
						<Button type="button" className="services-button">
							Dienstleistungen ansehen
						</Button>
					</a>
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
					<a href="#contact" className="home-link">
						< Button type="submit" className="go-to-contact-button">
							Hier Kontakt aufnehmen
						</Button>

					</a>
				</div>

			</div>
		</div>
	);
}

export default Home;