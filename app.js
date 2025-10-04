require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const path = require('path');

const app = express();
app.set('view engine', 'ejs');
const port = 3000;

mongoose.connect(process.env.DATABASE_URL)
  .then(() => console.log('Database connected successfully.'))
  .catch(err => console.error('Database connection error:', err));

const articleSchema = new mongoose.Schema({
  topic: { type: String, required: true, trim: true },
  link: { type: String, required: true, trim: true },
  stance: { type: String, required: true, enum: ['Pro', 'Con', 'Neutral'] },
  submittedAt: { type: Date, default: Date.now }
});
const Article = mongoose.model('Article', articleSchema);

app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

// Homepage route: now shows all topics
app.get('/', async (req, res) => {
    try {
        const topics = await Article.distinct('topic');
        res.render('index', { topics: topics });
    } catch (error) {
        res.status(500).send('Error fetching topics.');
    }
});

// Route to show the submission form
app.get('/submit', (req, res) => {
    res.render('submit');
});

// Route to handle form submissions
app.post('/submit-article', async (req, res) => {
  try {
    // NEW: Normalize the topic to be lowercase and trimmed of whitespace
    const normalizedTopic = req.body.topic.trim().toLowerCase();

    const newArticle = new Article({
      topic: normalizedTopic, // Use the clean, normalized topic
      link: req.body.link,
      stance: req.body.stance
    });
    
    await newArticle.save();
    res.redirect('/'); // Redirect to the homepage after submission
  } catch (error) {
    console.error('Error saving article:', error);
    res.status(500).send('Error saving article.');
  }
});

// Dynamic route for a specific topic
app.get('/topic/:topicName', async (req, res) => {
  try {
    const topicName = decodeURIComponent(req.params.topicName);
    const articles = await Article.find({ topic: topicName });
    res.render('topic', { topicName: topicName, articles: articles });
  } catch (error) {
    res.status(500).send('Error fetching articles for this topic.');
  }
});

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});