import express from 'express';
import bodyParser from 'body-parser';
import jwt from 'jsonwebtoken';

const app = express();
app.use(bodyParser.json());

app.post('/api/login', (req, res) => {
  const { username, password } = req.body;
  // Authenticate user
  const token = jwt.sign({ username }, process.env.JWT_SECRET as string);
  res.json({ token });
});

export default app;
