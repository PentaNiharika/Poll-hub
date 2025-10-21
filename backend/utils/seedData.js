const User = require('../models/User');
const Poll = require('../models/Poll');

const seedData = async () => {
  try {
    // Check if data already exists
    const userCount = await User.countDocuments();
    const pollCount = await Poll.countDocuments();

    if (userCount > 0 || pollCount > 0) {
      console.log('Database already has data, skipping seed...');
      return;
    }

    console.log('Seeding database with dummy data...');

    // Create dummy users
    const users = await User.create([
      {
        username: 'john_doe',
        email: 'john@example.com',
        password: 'password123'
      },
      {
        username: 'jane_smith',
        email: 'jane@example.com',
        password: 'password123'
      },
      {
        username: 'poll_master',
        email: 'master@example.com',
        password: 'password123'
      }
    ]);

    // Create dummy polls
    const polls = await Poll.create([
      {
        title: 'What is your favorite programming language?',
        description: 'Choose your preferred programming language for web development',
        options: [
          { text: 'JavaScript', votes: 15, voters: [] },
          { text: 'Python', votes: 12, voters: [] },
          { text: 'Java', votes: 8, voters: [] },
          { text: 'TypeScript', votes: 10, voters: [] }
        ],
        creator: users[0]._id,
        totalVotes: 45,
        tags: ['programming', 'development', 'technology']
      },
      {
        title: 'Best time for a team meeting?',
        description: 'Help us decide the best time slot for our weekly team meetings',
        options: [
          { text: '9:00 AM', votes: 7, voters: [] },
          { text: '2:00 PM', votes: 12, voters: [] },
          { text: '4:00 PM', votes: 5, voters: [] }
        ],
        creator: users[1]._id,
        totalVotes: 24,
        tags: ['work', 'meeting', 'schedule']
      },
      {
        title: 'Favorite Pizza Topping?',
        description: 'What topping makes the perfect pizza for you?',
        options: [
          { text: 'Pepperoni', votes: 20, voters: [] },
          { text: 'Mushrooms', votes: 8, voters: [] },
          { text: 'Pineapple', votes: 5, voters: [] },
          { text: 'Extra Cheese', votes: 15, voters: [] }
        ],
        creator: users[2]._id,
        totalVotes: 48,
        tags: ['food', 'pizza', 'preferences']
      },
      {
        title: 'Which framework do you prefer?',
        description: 'Frontend framework preference survey',
        options: [
          { text: 'React', votes: 25, voters: [] },
          { text: 'Vue.js', votes: 12, voters: [] },
          { text: 'Angular', votes: 8, voters: [] },
          { text: 'Svelte', votes: 6, voters: [] }
        ],
        creator: users[0]._id,
        totalVotes: 51,
        tags: ['frontend', 'framework', 'development']
      }
    ]);

    // Update users with their created polls
    await User.findByIdAndUpdate(users[0]._id, {
      createdPolls: [polls[0]._id, polls[3]._id]
    });
    await User.findByIdAndUpdate(users[1]._id, {
      createdPolls: [polls[1]._id]
    });
    await User.findByIdAndUpdate(users[2]._id, {
      createdPolls: [polls[2]._id]
    });

    console.log('Database seeded successfully!');
    console.log(`Created ${users.length} users and ${polls.length} polls`);
  } catch (error) {
    console.error('Error seeding database:', error);
  }
};

module.exports = { seedData };