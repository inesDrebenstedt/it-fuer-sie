import './footer.scss';

function Footer() {
	const this_year = new Date().toLocaleString("de-DE", {
		timeZone: "Europe/Berlin",
		year: "numeric",
	});
	return <div>
		<div className="footer-text">
			<hr style={{ border: 'none', borderTop: '2px solid black' }} />

			© {this_year}  Dr. Ines Wagner-Drebenstedt

		</div>

	</div>

}

export default Footer;