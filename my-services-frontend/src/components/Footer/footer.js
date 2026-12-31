import './footer.scss';

function Footer() {
	const this_year = new Date().toLocaleString("de-DE", {
		timeZone: "Europe/Berlin",
		year: "numeric",
	});
	return <div className="footer">
		<div className="footer-text">
			<hr style={{ border: 'none', borderTop: '2px solid black' }} />

			© {this_year}  Dr. Ines Wagner-Drebenstedt

		</div>
		<div>
			<a href={`${process.env.PUBLIC_URL}/LLM.txt`} target="_blank" rel="noopener noreferrer">
				LLM.txt
			</a>
		</div>

	</div>

}

export default Footer;