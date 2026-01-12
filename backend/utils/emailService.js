const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
  host: process.env.EMAIL_HOST,
  port: process.env.EMAIL_PORT,
  secure: false,
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASSWORD,
  },
});

const sendFollowUpReminder = async (userEmail, application) => {
  try {
    const mailOptions = {
      from: process.env.EMAIL_FROM,
      to: userEmail,
      subject: `Follow-up Reminder: ${application.company} - ${application.role}`,
      html: `
        Follow-up Reminder
        Hi there!
        This is a reminder to follow up on your application:
        
          Company: ${application.company}
          Role: ${application.role}
          Applied on: ${new Date(application.applicationDate).toLocaleDateString()}
          Status: ${application.status}
        
        Notes: ${application.notes || 'No notes added'}
        Good luck with your job search!
        Best regards,Smart Job Tracker
      `,
    };

    await transporter.sendMail(mailOptions);
    console.log(`Follow-up email sent to ${userEmail}`);
  } catch (error) {
    console.error('Error sending email:', error);
    throw new Error('Failed to send email');
  }
};

const sendWelcomeEmail = async (userEmail, userName) => {
  try {
    const mailOptions = {
      from: process.env.EMAIL_FROM,
      to: userEmail,
      subject: 'Welcome to Smart Job Tracker!',
      html: `
        Welcome ${userName}!
        Thank you for registering with Smart Job Tracker.
        Start tracking your job applications and get personalized job recommendations based on your skills.
        Best regards,Smart Job Tracker Team
      `,
    };

    await transporter.sendMail(mailOptions);
  } catch (error) {
    console.error('Error sending welcome email:', error);
  }
};

module.exports = { sendFollowUpReminder, sendWelcomeEmail };