const express = require('express');
const auth = require('../middleware/auth');
const User = require('../models/User');

const router = express.Router();

// Get profile by id
router.get('/:id', auth, async (req, res) => {
  try {
    const user = await User.findById(req.params.id).select('-password');
    if (!user) return res.status(404).json({ message: 'User not found' });

    res.json(user);
  } catch (err) {
    console.error(err.message);
    if (err.kind === 'ObjectId') return res.status(404).json({ message: 'User not found' });
    res.status(500).send('Server error');
  }
});

// Follow user
router.put('/follow/:id', auth, async (req, res) => {
  if (req.user.id === req.params.id) return res.status(400).json({ message: 'Cannot follow yourself' });

  try {
    const userToFollow = await User.findById(req.params.id);
    const current = await User.findById(req.user.id);

    if (!userToFollow) return res.status(404).json({ message: 'User not found' });

    if (current.following.includes(userToFollow.id)) {
      return res.status(400).json({ message: 'Already following' });
    }

    current.following.push(userToFollow.id);
    userToFollow.followers.push(current.id);

    await current.save();
    await userToFollow.save();

    res.json({ following: current.following, followers: userToFollow.followers });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

// Unfollow user
router.put('/unfollow/:id', auth, async (req, res) => {
  if (req.user.id === req.params.id) return res.status(400).json({ message: 'Cannot unfollow yourself' });

  try {
    const userToUnfollow = await User.findById(req.params.id);
    const current = await User.findById(req.user.id);

    if (!userToUnfollow) return res.status(404).json({ message: 'User not found' });

    current.following = current.following.filter(id => id.toString() !== req.params.id);
    userToUnfollow.followers = userToUnfollow.followers.filter(id => id.toString() !== current.id);

    await current.save();
    await userToUnfollow.save();

    res.json({ following: current.following, followers: userToUnfollow.followers });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

// Search users by name/email
router.get('/search/:query', auth, async (req, res) => {
  try {
    const regex = new RegExp(req.params.query, 'i');
    const users = await User.find({ $or: [{ name: regex }, { email: regex }] }).select('-password');
    res.json(users);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

module.exports = router;
