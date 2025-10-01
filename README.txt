# StalkKarna Backend Setup Guide

## Step-by-Step (in Hindi + English)

1. Install Node.js if not already: https://nodejs.org/

2. Open terminal (CMD) and go to the folder:
   cd stalkkarna-backend

3. Install dependencies:
   npm install

4. Replace MongoDB URI in server.js:
   mongoose.connect('YOUR_MONGODB_URI_HERE', ...)

5. Start the server:
   node server.js

6. Open stalkkarna.html in your browser and test the form.

When form is submitted, data will be saved to MongoDB.