import express from 'express';
import nodemailer from 'nodemailer';
import dotenv from 'dotenv';
import cors from 'cors';

//serve whole app (BE+FE):
//import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';

dotenv.config();

const app = express();

// must also allow preflight
app.options('*', cors());

app.use((req, res, next) => {
	res.setHeader("Access-Control-Allow-Origin", "http://localhost:3000");
	res.setHeader("Access-Control-Allow-Methods", "OPTIONS, GET, POST");
	res.setHeader("Access-Control-Allow-Headers", "Content-Type");
	next();
});

app.use(express.json());

app.post('/api/contact', async (req, res) => {
	try {
		const { name, email, message } = req.body;
		const transporter = nodemailer.createTransport({
			host: 'smtp.gmail.com',
			port: 587,
			secure: false,
			auth: {
				user: process.env.MAIL_USER,
				pass: process.env.MAIL_PASS,
			},
		});

		await transporter.sendMail({
			from: `"Website Contact" <${process.env.MAIL_USER}>`,
			to: process.env.MAIL_USER,
			replyTo: email,
			subject: `Contact from ${name}`,
			text: message,
		});
	} catch (err) {
		console.error(err);
		return res.status(500).json({ ok: false, error: "Beim Senden der Mail lief etwas schief. Bitte senden Sie Ihre Nachricht an die oben genannte Email Adresse." });
	}
});

app.listen(3001, () =>
	console.log('Backend running on http://localhost:3001')
);




const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Serve React build folder.
// with this, Express will serve static files from the build folder.
app.use(express.static(path.join(__dirname, '../../my-services-frontend/build')));

// Catch-all → React frontend
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, '../../my-services-frontend/build/index.html'));
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
