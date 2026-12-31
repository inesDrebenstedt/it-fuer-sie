const SITE_URL = 'https://inesdrebenstedt.github.io/it-fuer-sie';

function Seo({ title, description, path = '/' }) {
	const canonicalUrl = path === '/' ? `${SITE_URL}/` : `${SITE_URL}${path}`;

	return (
		<>
			<title>{title}</title>
			<meta name="description" content={description} />
			<link rel="canonical" href={canonicalUrl} />
			<meta property="og:title" content={title} />
			<meta property="og:description" content={description} />
			<meta property="og:url" content={canonicalUrl} />
			<meta name="twitter:title" content={title} />
			<meta name="twitter:description" content={description} />
		</>
	);
}

export default Seo;
