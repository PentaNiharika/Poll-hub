const Poll = require('../models/Poll');
const User = require('../models/User');

exports.getPolls = async (req, res) => {
  try {
    const polls = await Poll.find({ isActive: true })
      .populate('creator', 'username')
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      polls
    });
  } catch (error) {
    res.status(500).json({ 
      success: false,
      message: 'Error fetching polls',
      error: error.message 
    });
  }
};

exports.createPoll = async (req, res) => {
  try {
    const { title, description, options, expiresAt, tags, image } = req.body;

    const pollData = {
      title,
      description,
      options: options.map(option => ({ text: option, votes: 0, voters: [] })),
      creator: req.user.userId,
      expiresAt,
      tags,
      image
    };

    const poll = new Poll(pollData);
    await poll.save();

    // Add to user's created polls
    await User.findByIdAndUpdate(req.user.userId, {
      $push: { createdPolls: poll._id }
    });

    await poll.populate('creator', 'username');

    res.status(201).json({
      success: true,
      message: 'Poll created successfully',
      poll
    });
  } catch (error) {
    res.status(500).json({ 
      success: false,
      message: 'Error creating poll',
      error: error.message 
    });
  }
};

exports.getPoll = async (req, res) => {
  try {
    const poll = await Poll.findById(req.params.id)
      .populate('creator', 'username');

    if (!poll) {
      return res.status(404).json({ 
        success: false,
        message: 'Poll not found' 
      });
    }

    res.json({
      success: true,
      poll
    });
  } catch (error) {
    res.status(500).json({ 
      success: false,
      message: 'Error fetching poll',
      error: error.message 
    });
  }
};

exports.votePoll = async (req, res) => {
  try {
    const { optionIndex } = req.body;
    const poll = await Poll.findById(req.params.id);

    if (!poll) {
      return res.status(404).json({ 
        success: false,
        message: 'Poll not found' 
      });
    }

    // Check if user already voted
    const hasVoted = poll.options.some(option => 
      option.voters.some(voter => voter.user.toString() === req.user.userId)
    );

    if (hasVoted) {
      return res.status(400).json({ 
        success: false,
        message: 'You have already voted on this poll' 
      });
    }

    // Add vote
    poll.options[optionIndex].votes += 1;
    poll.options[optionIndex].voters.push({ user: req.user.userId });
    poll.totalVotes += 1;
    await poll.save();

    // Add to user's voted polls
    await User.findByIdAndUpdate(req.user.userId, {
      $push: { 
        votedPolls: { 
          poll: poll._id, 
          choice: poll.options[optionIndex].text 
        } 
      }
    });

    await poll.populate('creator', 'username');

    res.json({
      success: true,
      message: 'Vote recorded successfully',
      poll
    });
  } catch (error) {
    res.status(500).json({ 
      success: false,
      message: 'Error voting on poll',
      error: error.message 
    });
  }
};

exports.bookmarkPoll = async (req, res) => {
  try {
    const poll = await Poll.findById(req.params.id);

    if (!poll) {
      return res.status(404).json({ 
        success: false,
        message: 'Poll not found' 
      });
    }

    const user = await User.findById(req.user.userId);
    const isBookmarked = user.bookmarkedPolls.some(
      bookmark => bookmark.poll.toString() === poll._id.toString()
    );

    if (isBookmarked) {
      // Remove bookmark
      user.bookmarkedPolls = user.bookmarkedPolls.filter(
        bookmark => bookmark.poll.toString() !== poll._id.toString()
      );
      await user.save();

      res.json({
        success: true,
        message: 'Poll unbookmarked successfully',
        bookmarked: false
      });
    } else {
      // Add bookmark
      user.bookmarkedPolls.push({ poll: poll._id });
      await user.save();

      res.json({
        success: true,
        message: 'Poll bookmarked successfully',
        bookmarked: true
      });
    }
  } catch (error) {
    res.status(500).json({ 
      success: false,
      message: 'Error bookmarking poll',
      error: error.message 
    });
  }
};

exports.deletePoll = async (req, res) => {
  try {
    const poll = await Poll.findById(req.params.id);

    if (!poll) {
      return res.status(404).json({ 
        success: false,
        message: 'Poll not found' 
      });
    }

    // Check if user is the creator
    if (poll.creator.toString() !== req.user.userId) {
      return res.status(403).json({ 
        success: false,
        message: 'Not authorized to delete this poll' 
      });
    }

    await Poll.findByIdAndDelete(req.params.id);

    // Remove from user's created polls
    await User.findByIdAndUpdate(req.user.userId, {
      $pull: { createdPolls: poll._id }
    });

    res.json({
      success: true,
      message: 'Poll deleted successfully'
    });
  } catch (error) {
    res.status(500).json({ 
      success: false,
      message: 'Error deleting poll',
      error: error.message 
    });
  }
};