// Email templates for various notifications

const welcomeTemplate = (userName) => `
  <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
    <h2 style="color: #4f46e5;">Welcome to MERN Polling App!</h2>
    <p>Hello ${userName},</p>
    <p>Thank you for joining our polling platform. You can now create polls, vote, and engage with the community.</p>
    <p>Happy polling!</p>
  </div>
`;

const pollNotificationTemplate = (pollTitle, pollUrl) => `
  <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
    <h2 style="color: #4f46e5;">New Poll Available!</h2>
    <p>A new poll "${pollTitle}" is now available for voting.</p>
    <a href="${pollUrl}" style="background-color: #4f46e5; color: white; padding: 10px 20px; text-decoration: none; border-radius: 5px;">Vote Now</a>
  </div>
`;

module.exports = {
  welcomeTemplate,
  pollNotificationTemplate
};