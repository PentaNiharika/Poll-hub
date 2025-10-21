const express = require('express');
const router = express.Router();
const pollController = require('../controllers/pollController');
const auth = require('../middlewares/auth');

// @route   GET api/polls
// @desc    Get all polls
// @access  Public
router.get('/', pollController.getPolls);

// @route   POST api/polls
// @desc    Create a poll
// @access  Private
router.post('/', auth, pollController.createPoll);

// @route   GET api/polls/:id
// @desc    Get poll by ID
// @access  Public
router.get('/:id', pollController.getPoll);

// @route   POST api/polls/:id/vote
// @desc    Vote on a poll
// @access  Private
router.post('/:id/vote', auth, pollController.votePoll);

// @route   POST api/polls/:id/bookmark
// @desc    Bookmark/Unbookmark a poll
// @access  Private
router.post('/:id/bookmark', auth, pollController.bookmarkPoll);

// @route   DELETE api/polls/:id
// @desc    Delete a poll
// @access  Private
router.delete('/:id', auth, pollController.deletePoll);

module.exports = router;