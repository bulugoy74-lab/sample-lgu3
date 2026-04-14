const express = require('express');
const app = express();

// 1. Set the port (Render uses process.env.PORT)
const PORT = process.env.PORT || 3000; 

// 2. Middleware & Settings
app.set('view engine', 'ejs');
app.use(express.static('public'));

// 3. Routes
app.get('/', (req, res) => res.render('index', { title: 'Home' }));
app.get('/services', (req, res) => res.render('services', { title: 'E-Services' }));
app.get('/news', (req, res) => res.render('news', { title: 'News & Updates' }));
app.get('/transparency', (req, res) => res.render('transparency', { title: 'Full Disclosure' }));
app.get('/contact', (req, res) => res.render('contact', { title: 'Contact Us' }));

// 4. THE ONLY LISTEN CALL (Move this to the very bottom)
app.listen(PORT, () => {
    console.log(`LGU System live on port ${PORT}`);
});