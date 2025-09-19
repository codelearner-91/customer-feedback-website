// MongoDB initialization script
// This script runs when the MongoDB container starts for the first time

// Switch to the customer-feedback database
db = db.getSiblingDB('customer-feedback');

// Create a user for the application
db.createUser({
  user: 'feedback_user',
  pwd: 'feedback_password',
  roles: [
    {
      role: 'readWrite',
      db: 'customer-feedback'
    }
  ]
});

// Create the feedbacks collection with validation
db.createCollection('feedbacks', {
  validator: {
    $jsonSchema: {
      bsonType: 'object',
      required: ['name', 'email', 'rating', 'message', 'createdAt'],
      properties: {
        name: {
          bsonType: 'string',
          maxLength: 100,
          description: 'Customer name is required and must be a string with max 100 characters'
        },
        email: {
          bsonType: 'string',
          pattern: '^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}$',
          description: 'Email is required and must be a valid email address'
        },
        rating: {
          bsonType: 'int',
          minimum: 1,
          maximum: 5,
          description: 'Rating is required and must be an integer between 1 and 5'
        },
        message: {
          bsonType: 'string',
          maxLength: 1000,
          description: 'Message is required and must be a string with max 1000 characters'
        },
        category: {
          bsonType: 'string',
          enum: ['general', 'product', 'service', 'support', 'other'],
          description: 'Category must be one of the allowed values'
        },
        createdAt: {
          bsonType: 'date',
          description: 'Created date is required and must be a date'
        }
      }
    }
  }
});

// Create indexes for better performance
db.feedbacks.createIndex({ email: 1 });
db.feedbacks.createIndex({ rating: 1 });
db.feedbacks.createIndex({ category: 1 });
db.feedbacks.createIndex({ createdAt: -1 });

// Insert a sample feedback entry
db.feedbacks.insertOne({
  name: 'Sample User',
  email: 'sample@example.com',
  rating: 5,
  message: 'This is a sample feedback entry created during database initialization.',
  category: 'general',
  createdAt: new Date()
});

print('Database initialization completed successfully!');
print('Created database: customer-feedback');
print('Created user: feedback_user');
print('Created collection: feedbacks with validation');
print('Created indexes for performance optimization');
print('Inserted sample feedback entry');
