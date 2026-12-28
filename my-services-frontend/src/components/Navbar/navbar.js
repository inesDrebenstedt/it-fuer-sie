
import './navbar.scss'

function Navbar() {
	return (
		<nav className="navbar">
			<div style={{ fontWeight: 'bold', fontSize: '1.2em' }}>
				<span>
					<a href="https://inesdrebenstedt.github.io/aboutmepage" target="_blank" rel="noopener noreferrer">
						{/*
					<img className='logo-image' style={{
						display: 'block',
						marginTop: '0.5%',
						marginLeft: '-1%',
						marginBottom: '1%',
						width: '35%',
						height: 'auto',
						objectFit: 'contain',
						position: 'relative'
					}} src={logo} alt="logo" />
					*/}
					</a>
				</span>
			</div>
			<div className="nav-links">
				<a href="#home">Startseite</a>
				<a href="#services">Dienstleistungen</a>
				<a href="#about">Über mich</a>
				<a href="#pricing">Preise</a>
				<a href="#contact">Kontakt</a>
				<a href="#imprint">Impressum</a>
				<a href="#gts">AGB</a>
				<a href="#casestudies">Aus meinem Alltag</a>
			</div>
		</nav>
	);
}

export default Navbar;

