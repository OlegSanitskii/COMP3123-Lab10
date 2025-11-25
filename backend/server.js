const express = require('express');
const cors = require('cors');
const jwt = require('jsonwebtoken');

const app = express();
const PORT = 4000;
const JWT_SECRET = 'supersecret123';

const fakeUser = {
  username: 'admin',
  password: '123',
  role: 'student',
};

app.use(cors());
app.use(express.json());

app.post('/api/login', (req, res) => {
  const { username, password } = req.body;

  if (username === fakeUser.username && password === fakeUser.password) {
    const payload = {
      username: fakeUser.username,
      role: fakeUser.role,
    };

    const token = jwt.sign(payload, JWT_SECRET, { expiresIn: '1h' });

    return res.json({ token });
  }

  return res.status(401).json({ message: 'Invalid credentials' });
});

function authMiddleware(req, res, next) {
  const authHeader = req.headers['authorization'];

  if (!authHeader) {
    return res.status(401).json({ message: 'Missing Authorization header' });
  }

  const [scheme, token] = authHeader.split(' ');

  if (scheme !== 'Bearer' || !token) {
    return res.status(401).json({ message: 'Invalid Authorization header format' });
  }

  jwt.verify(token, JWT_SECRET, (err, decoded) => {
    if (err) {
      return res.status(401).json({ message: 'Invalid or expired token' });
    }

    req.user = decoded;
    next();
  });
}

app.get('/api/profile', authMiddleware, (req, res) => {
  return res.json({
    message: 'Protected profile data from server',
    user: req.user,
  });
});

app.listen(PORT, () => {
  console.log(`Auth API listening at http://localhost:${PORT}`);
});
