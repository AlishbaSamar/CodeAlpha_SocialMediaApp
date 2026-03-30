const express = require('express');
const multer = require('multer');
const path = require('path');

const auth = require('../middleware/auth');
const Post = require('../models/Post');
const User = require('../models/User');

const router = express.Router();

// multer config for image uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, 'uploads/'),
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
    cb(null, uniqueSuffix + path.extname(file.originalname));
  },
});

const upload = multer({ storage, limits: { fileSize: 5 * 1024 * 1024 } });

// Create a post
router.post('/', [auth, upload.single('image')], async (req, res) => {
  try {
    const text = req.body.text ? req.body.text.trim() : '';
    if (!text) return res.status(400).json({ message: 'Text is required' });

    const mood = ['Ecstatic', 'Happy', 'Neutral', 'Sad', 'Angry'].includes(req.body.mood)
      ? req.body.mood
      : 'Neutral';

    const post = new Post({
      user: req.user.id,
      text,
      mood,
      image: req.file ? `${req.protocol}://${req.get('host')}/uploads/${req.file.filename}` : '',
    });

    await post.save();
    await post.populate('user', ['name', 'avatar']);

    res.status(201).json(post);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

// Get feed (all posts)
router.get('/', auth, async (req, res) => {
  try {
    const posts = await Post.find()
      .sort({ createdAt: -1 })
      .populate('user', ['name', 'avatar'])
      .populate('comments.user', ['name', 'avatar']);
    res.json(posts);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

// Get posts by user
router.get('/user/:id', auth, async (req, res) => {
  try {
    const posts = await Post.find({ user: req.params.id })
      .sort({ createdAt: -1 })
      .populate('user', ['name', 'avatar'])
      .populate('comments.user', ['name', 'avatar']);
    res.json(posts);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

// Like
router.put('/like/:id', auth, async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) return res.status(404).json({ message: 'Post not found' });

    if (post.likes.includes(req.user.id)) {
      return res.status(400).json({ message: 'Already liked' });
    }

    post.likes.push(req.user.id);
    await post.save();
    res.json(post.likes);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

// Unlike
router.put('/unlike/:id', auth, async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) return res.status(404).json({ message: 'Post not found' });

    post.likes = post.likes.filter(userId => userId.toString() !== req.user.id);
    await post.save();
    res.json(post.likes);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

// Comment
router.post('/comment/:id', auth, async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) return res.status(404).json({ message: 'Post not found' });

    const text = req.body.text ? req.body.text.trim() : '';
    if (!text) return res.status(400).json({ message: 'Comment text required' });

    const comment = {
      user: req.user.id,
      text,
      createdAt: Date.now(),
    };

    post.comments.push(comment);
    await post.save();
    await post.populate('comments.user', ['name', 'avatar']);

    res.json(post.comments);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

// Delete post
router.delete('/:id', auth, async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) return res.status(404).json({ message: 'Post not found' });

    if (post.user.toString() !== req.user.id) return res.status(401).json({ message: 'Unauthorized' });

    await post.remove();
    res.json({ message: 'Post removed' });
  } catch (err) {
    console.error(err.message);
    if (err.kind === 'ObjectId') return res.status(404).json({ message: 'Post not found' });
    res.status(500).send('Server error');
  }
});

module.exports = router;
