const Article = require('../models/Article');

// Function to fetch all articles
exports.getAll = async (req, res) => {
  try {
    const articles = await Article.find();
    res.json(articles);  // Return articles as JSON
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Error fetching articles' });
  }
};

exports.getNew = (req, res) => {
  res.render('articles/new', { article: new Article() });
};

exports.getById = async (req, res) => {
  try {
    const article = await Article.findById(req.params.id);
    if (!article) return res.status(404).send('Article not found');
    res.json(article);  // Make sure the response is in JSON format
  } catch (err) {
    console.error(err);
    res.status(500).send('Error fetching article');
  }
};

exports.getEdit = async (req, res) => {
  try {
    const article = await Article.findById(req.params.id);
    if (!article) return res.redirect('/');
    res.render('articles/edit', { article });
  } catch (err) {
    console.error(err);
    res.redirect('/');
  }
};

exports.update = async (req, res) => {
  try {
    let article = await Article.findById(req.params.id);
    if (!article) return res.redirect('/');
    article.title = req.body.title;
    article.description = req.body.description;
    article.markdown = req.body.markdown;
    await article.save();
    res.redirect(`/articles/${article._id}`);
  } catch (err) {
    console.error(err);
    res.render('articles/edit', { article });
  }
};

exports.create = async (req, res) => {
  try {
    const { title, description, markdown } = req.body;

    if (!title || !markdown) {
      return res.status(400).json({ error: 'Title and Markdown are required' });
    }

    const article = new Article({ title, description, markdown });
    const saved = await article.save();

    res.status(201).json(saved); // ✅ send JSON back to frontend
  } catch (err) {
    console.error(err);
    res.status(400).json({ error: err.message }); // ❌ don't use res.render in APIs
  }
};

exports.delete = async (req, res) => {
  try {
    await Article.findByIdAndDelete(req.params.id);
    res.status(200).json({ message: 'Article deleted successfully' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to delete article' });
  }
};