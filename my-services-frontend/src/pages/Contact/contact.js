import './contact.scss';
import { useRef, useState, useCallback  } from "react";
import Button from '../../components/Button/button';
//Webpack / Vite takes all imported CSS files and injects them into the single global CSS bundle at runtime:
import '../../components/Button/button.scss';


const Contact = () => {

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


	const sendEmail =  (e) => {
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
						<p >
							Ihre Anfrage wird schnellstmöglich beantwortet.
						</p>
						{!isMailSent &&
							<div className="contact-form">
								<form ref={refForm} onSubmit={sendEmail}>
									<div className="form-group">
										<label></label>
										<input type="text" name="from_name" placeholder="Ihr Name" required />
									</div>

									<div className="form-group">
										<label></label>
										<input type="email" name="sender_email" placeholder="Ihre E-Mail-Adresse" required />
									</div>

									<div className="form-group">
										<label></label>
										<input type="text" name="subjectField" placeholder="Betreff Ihrer Nachricht" required />
									</div>

									<div className="form-group">
										<label></label>
										<textarea name="message" placeholder="Ihre Nachricht" required />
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
					</div>
				</div>
			</section>
		</>
	)
}

export default Contact;