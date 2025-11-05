import express from 'express';
import cors from 'cors';

const app = express();
const port = 3001;

app.use(cors());
app.use(express.json());

app.post('/api/contact', (req, res) => {
  const { name, email, message } = req.body;

  console.log('Received contact form submission:');
  console.log(`Name: ${name}`);
  console.log(`Email: ${email}`);
  console.log(`Message: ${message}`);

  // In a real application, you would add logic here to
  // send an email or save the details to a database.

  res.status(200).json({ message: 'Message received successfully!' });
});

app.listen(port, () => {
  console.log(`Backend server listening at http://localhost:${port}`);
});