// Drive link of my resume
// https://drive.google.com/file/d/12E7OWd_93fslq961uGustPnOpRfXLCga/view?usp=drive_link


// Create me a single page website of my own portfolio, I'm providing you my passport size image, and drive link of my resume for reference, fetch details of me from that resume to include in the portfolio and also provide a download resume option on the website so that whoever presses on the download button can be able to download it from there, also provide link for mail from where someone can directly mail me.
// Use the following technologies:
// - HTML
// - simple CSS
// - Bootstrap
// - Js 

// I've created a project structure for now follow it
// images(directory) includes my passport size image with file name: 'Bhagyesh_MCA2403106.jpg'
// app.js
// index.html
// style.css

// Note: Keep the portfolio simple and sober, use natural colors, and make it so that it looks like a beginner has developed it.


console.log('Portfolio loaded successfully.');
const express = require('express');
const path = require('path');

const app = express();
const PORT = 3000; 

app.use(express.static(__dirname));


app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

app.get('/about', (req, res) => {
  res.send('<h2>About Bhagyesh</h2><p>This is the about page.</p>');
});

app.use((req, res) => {
  res.status(404).send('404: Page not found');
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
