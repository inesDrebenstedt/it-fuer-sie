import './contact.scss';
import { useRef, useState, useCallback } from "react";
import Button from '../../components/Button/button';
//Webpack / Vite takes all imported CSS files and injects them into the single global CSS bundle at runtime:
import { getCalApi } from "@calcom/embed-react";
import { useEffect } from "react";
import { myEmail } from '../Home/home';


const Contact = () => {

	useEffect(() => {
		(async function () {
			const cal = await getCalApi({ "namespace": "60min" });
			cal("ui", { "hideEventTypeDetails": false, "layout": "month_view" });
		})();
	}, [])

	const [isMailSent, setIsMailSent] = useState(false);
	const refForm = useRef();

	const submitContactForm = async (data) => {
		const response = await fetch('http://localhost:3001/api/contact', {
			method: 'POST',
			headers: {
				'Content-Type': 'application/json'
			},
			body: JSON.stringify(data),
		});

		return response.json();
	}


	const sendEmail = (e) => {
		e.preventDefault();
		const formData = new FormData(e.target);
		const payload = {
			name: formData.get('from_name'),
			subject: formData.get('subjectField'),
			email: formData.get('sender_email'),
			message: formData.get('message'),
		};
		const result = submitContactForm(payload);

		setIsMailSent(true);
		e.target.reset();
	}

	return (
		<>
			<section id="contact">
				<div className='container contact-page'>
					<div className='text-zone'>
						<h1>
							Kontakt

						</h1>

						<br />
						<div>
							Schreiben Sie mir unverbindlich Ihr Anliegen. Ich werde mich schnellstmöglich bei Ihnen melden.<br />
							Sie wissen nicht, wie Sie Ihr Anliegen formulieren sollen? Kein Problem! <br />
							Ich helfe Ihnen gerne dabei, Ihre Anfrage zu konkretisieren.
							<div>
								{/* TODO: für Fomular}
								<p>
									Sie erklären sich durch die Nutzung der unten aufgeführten Kontaktmöglichkeiten damit einverstanden,
									daß Ihre Daten zur Bearbeitung Ihrer Nachricht <a href="#imprint">verarbeitet und gespeichert</a> werden.
								</p>
								*/}
								Mit Nutzung der unten aufgeführten Kontaktmöglichkeiten werden die von Ihnen übermittelten Angaben
								zur Bearbeitung Ihrer Anfrage verarbeitet. Rechtsgrundlage ist bei
								vorvertraglichen oder vertraglichen Anfragen Art. 6 Abs. 1 lit. b DSGVO.
								Bei allgemeinen Anfragen kann Art. 6 Abs. 1 lit. f DSGVO gelten.
								Weitere Informationen finden Sie in der Datenschutzerklärung.
							</div>
							<h4>
								{myEmail}
							</h4>

						</div>
						<div>
							Sie wissen bereits, was Sie möchten? <br />
							Dann können Sie direkt einen Termin vereinbaren. <br /><br />


							<p>
								Durch die Buchung werden Name, E-Mail-Adresse, Telefonnummer,
								Terminangaben und freiwillige Nachrichten an Cal.com übermittelt.
								Weitere Informationen finden Sie in der Datenschutzerklärung.
							</p>

							<button data-cal-namespace="60min"
								data-cal-link="ines-drebenstedt-lpbjo8/60min"
								data-cal-config='{"layout":"month_view","useSlotsViewOnSmallScreen":"true"}'
								className="booking-button"
							>
								<h4>
									Termin buchen
								</h4>
							</button>
						</div>

						{/* TODO: Kontaktformular
						<p >
							Ihre Anfrage wird schnellstmöglich beantwortet.
						</p>
						{!isMailSent &&
							<div className="contact-form">
								<form ref={refForm} onSubmit={sendEmail}>
									<div className="form-group">
										<label htmlFor="from_name">Ihr Name</label>
											<input
											id="from_name"
											type="text"
											name="from_name"
											autoComplete="name"
											required
											/>
									</div>

									<div className="form-group">
										<label htmlFor="sender_email">Ihre E-Mail-Adresse</label>
											<input
											id="sender_email"
											type="email"
											name="sender_email"
											autoComplete="email"
											required
											/>
									</div>

									<div className="form-group">
										<label htmlFor="message">Ihre Nachricht</label>
											<textarea
											id="message"
											name="message"
											required
											/>
									</div>

									<div className="form-group">
										<label htmlFor="message">Ihre Nachricht</label>
											<textarea
											id="message"
											name="message"
											required
											/>
									</div>

									< Button type="submit" className="submit-btn">
										Nachricht senden
									</Button>
								</form>
							</div>

						}
						{isMailSent &&
							<div className='after-contact-form'>
								<br />
								<br />
								<p style={{
									color: "rgb(0, 0, 0)",
									fontSize: '24px',
								}}
								>
									Ihre Nachricht wurde gesendet!
								</p>
								<input
									type="button"
									className='flat-button'
									value="Zurück zum Kontaktformular"
									onClick={() => setIsMailSent(false)}
								/>
							</div>
						}
							*/}
					</div>
				</div>
			</section>

		</>
	)
}

export default Contact;