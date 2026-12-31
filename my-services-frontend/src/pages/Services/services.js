import './services.scss'


function Services() {
    const services = [
        {
            icon: "💻",
            title: "IT-Beratung & Unterstützung",
            description: "Individuelle IT-Beratung, technische Hilfe und Unterstützung bei Problemen mit Computer, Smartphone und digitalen Geräten."
        },
		        {
            icon: "🧭",
            title: "Orientierung im digitalen Alltag",
            description: "Ich helfe Ihnen, sich im Dschungel der Fachbegriffe zurechtzufinden – verständlich, ohne Fachsimpelei."
        },
		        {
            icon: "🤝",
            title: "Hilfe auf Augenhöhe",
            description: "Ich hole Sie dort ab, wo Sie stehen. Mit Geduld, Transparenz und einer verständlichen Erklärung für jeden Schritt."
        },
        {
            icon: "🤖",
            title: "KI – sinnvoll und sicher nutzen",
            description: "Datensichere KI-Nutzung, Unterstützung bei der Einführung und Hilfe, wenn KI einmal nicht das tut, was sie soll."
        },
        {
            icon: "🔒",
            title: "Datenschutz & Sicherheit",
            description: "Verständliche Beratung rund um Datenschutz, Datensicherheit und den sicheren Umgang mit digitalen Diensten."
        },
        {
            icon: "🎓",
            title: "Schulungen & Workshops",
            description: "Geduldige Erklärungen, praktische Übungen und verständliche Workshops – angepasst an Ihre Vorkenntnisse."
        },

    ];

    return (
	<div className="services-page-container">
        <section className="services-page">
            <header className="services-intro">
                <h1>IT-Dienstleistungen für Computer, Smartphone & Co.</h1>
                <p>
                    Technik muss nicht kompliziert sein. <br/>
                    Ich unterstütze Sie persönlich, verständlich -
                    ohne unnötige Fachbegriffe.
                </p>
            </header>

            <div className="services-grid">
                {services.map((service, index) => (
                    <article className="service-card" key={index}>
                        <div className="service-icon" aria-hidden="true">
                            {service.icon}
                        </div>
                        <div>
                            <h3>{service.title}</h3>
                            <p>{service.description}</p>
                        </div>
                    </article>
                ))}
            </div>
        </section>
	</div>
    );
}

export default Services;
