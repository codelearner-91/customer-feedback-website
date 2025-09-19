# Customer Feedback Website

A modern, responsive website for collecting and storing customer feedback in a MongoDB database. Built with Node.js, Express.js, and vanilla HTML/CSS/JavaScript.

## Features

- **Beautiful, Responsive UI**: Modern design with gradient backgrounds and smooth animations
- **Interactive Star Rating**: 5-star rating system with visual feedback
- **Form Validation**: Client-side and server-side validation
- **Real-time Character Count**: For feedback message with visual indicators
- **Category Selection**: Organize feedback by type (General, Product, Service, Support, Other)
- **Rate Limiting**: Protection against spam submissions
- **MongoDB Integration**: Secure data storage with proper schema validation
- **API Endpoints**: RESTful API for feedback management
- **Statistics**: Built-in analytics for feedback data

## Tech Stack

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - MongoDB object modeling
- **CORS** - Cross-origin resource sharing
- **Express Rate Limit** - Rate limiting middleware

### Frontend
- **HTML5** - Semantic markup
- **CSS3** - Modern styling with gradients and animations
- **Vanilla JavaScript** - No frameworks, pure JS
- **Font Awesome** - Icons

## Installation

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local installation or MongoDB Atlas)
- npm or yarn

### Setup

1. **Clone or download the project**
   ```bash
   cd customer-feedback-website
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Environment Configuration**
   - Copy `env.example` to `.env`
   - Update the MongoDB connection string:
   ```bash
   cp env.example .env
   ```
   
   Edit `.env` file:
   ```
   MONGODB_URI=mongodb://localhost:27017/customer-feedback
   PORT=3000
   NODE_ENV=development
   ```

4. **Start MongoDB**
   - If using local MongoDB, make sure it's running
   - If using MongoDB Atlas, update the connection string in `.env`

5. **Run the application**
   ```bash
   # Development mode (with auto-restart)
   npm run dev
   
   # Production mode
   npm start
   ```

6. **Access the website**
   Open your browser and navigate to `http://localhost:3000`

## API Endpoints

### Submit Feedback
```
POST /api/feedback
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "rating": 5,
  "message": "Great service!",
  "category": "service"
}
```

### Get All Feedback (with pagination)
```
GET /api/feedback?page=1&limit=10&category=service
```

### Get Feedback Statistics
```
GET /api/feedback/stats
```

### Health Check
```
GET /api/health
```

## Database Schema

The feedback collection uses the following schema:

```javascript
{
  name: String (required, max 100 chars),
  email: String (required, valid email format),
  rating: Number (required, 1-5),
  message: String (required, max 1000 chars),
  category: String (enum: general, product, service, support, other),
  createdAt: Date (auto-generated)
}
```

## Features in Detail

### Frontend Features
- **Responsive Design**: Works on desktop, tablet, and mobile devices
- **Interactive Star Rating**: Click to rate with visual feedback
- **Real-time Validation**: Form validation as you type
- **Character Counter**: Live count for message field with color coding
- **Loading States**: Visual feedback during form submission
- **Success Animation**: Smooth transition to success message
- **Error Handling**: Clear error messages for validation failures

### Backend Features
- **Input Validation**: Server-side validation for all fields
- **Rate Limiting**: 100 requests per 15 minutes per IP
- **CORS Support**: Cross-origin requests enabled
- **Error Handling**: Comprehensive error handling and logging
- **Data Sanitization**: Input sanitization and validation
- **MongoDB Integration**: Proper connection handling and error recovery

## Customization

### Styling
- Edit `public/styles.css` to customize colors, fonts, and layout
- The design uses CSS custom properties for easy theming
- Gradient backgrounds and animations can be modified

### Form Fields
- Add new fields by updating the HTML form, CSS styles, and JavaScript validation
- Update the MongoDB schema in `server.js` to include new fields
- Modify the API endpoint to handle new data

### Database
- Change the database name in the MongoDB connection string
- Modify the schema in `server.js` to add new fields or validation rules
- Add indexes for better performance on large datasets

## Deployment

### Local Development
```bash
npm run dev
```

### Production Deployment
1. Set `NODE_ENV=production` in your environment
2. Use a process manager like PM2:
   ```bash
   npm install -g pm2
   pm2 start server.js --name feedback-app
   ```

### Environment Variables
- `MONGODB_URI`: MongoDB connection string
- `PORT`: Server port (default: 3000)
- `NODE_ENV`: Environment (development/production)

## Security Features

- **Rate Limiting**: Prevents spam and abuse
- **Input Validation**: Both client and server-side validation
- **CORS Configuration**: Controlled cross-origin access
- **Data Sanitization**: Prevents injection attacks
- **Error Handling**: No sensitive information in error messages

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

MIT License - feel free to use this project for personal or commercial purposes.

## Support

If you encounter any issues or have questions:
1. Check the console for error messages
2. Verify MongoDB is running and accessible
3. Ensure all environment variables are set correctly
4. Check the network tab for API request/response details

## Future Enhancements

- User authentication and admin dashboard
- Email notifications for new feedback
- Advanced analytics and reporting
- File upload support for attachments
- Multi-language support
- Dark mode theme
- Export functionality (CSV, PDF)
