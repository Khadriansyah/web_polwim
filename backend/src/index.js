require('dotenv').config();
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');

const app = express();
const port = process.env.PORT || 5000;

// Security Middleware (HTTP Headers)
app.use(helmet());
app.use(helmet.crossOriginResourcePolicy({ policy: "cross-origin" })); // Allow serving static files across origins

// Rate Limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 menit
  max: 100, // Maksimal 100 request per IP dalam 15 menit
  message: { error: 'Terlalu banyak permintaan, coba lagi setelah 15 menit.' },
});
app.use('/api', limiter); // Hanya terapkan rate limiter untuk API routes

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use('/uploads', express.static('uploads'));

// Basic route
app.get('/', (req, res) => {
  res.json({ message: 'Polwim API is running' });
});

// Import routes
const beritaRoutes = require('./routes/berita');
const dosenRoutes = require('./routes/dosen');
const galeriRoutes = require('./routes/galeri');
const prodiRoutes = require('./routes/prodi');
const statisRoutes = require('./routes/statis');
const pengaturanRoutes = require('./routes/pengaturan');

// Register routes
app.use('/api/berita', beritaRoutes);
app.use('/api/dosen', dosenRoutes);
app.use('/api/galeri', galeriRoutes);
app.use('/api/prodi', prodiRoutes);
app.use('/api/statis', statisRoutes);
app.use('/api/pengaturan', pengaturanRoutes);

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
