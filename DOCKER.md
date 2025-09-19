# Docker Setup for Customer Feedback Website

This document provides instructions for running the Customer Feedback Website using Docker and Docker Compose.

## Prerequisites

- Docker (version 20.10 or higher)
- Docker Compose (version 2.0 or higher)

## Quick Start

### Production Setup

1. **Build and run the complete stack:**
   ```bash
   docker-compose up -d
   ```

2. **Access the application:**
   - Website: http://localhost:3000
   - MongoDB Admin (Mongo Express): http://localhost:8081
     - Username: `admin`
     - Password: `admin123`

3. **Stop the services:**
   ```bash
   docker-compose down
   ```

### Development Setup

1. **Run in development mode:**
   ```bash
   docker-compose -f docker-compose.dev.yml up -d
   ```

2. **View logs:**
   ```bash
   docker-compose -f docker-compose.dev.yml logs -f
   ```

3. **Stop development services:**
   ```bash
   docker-compose -f docker-compose.dev.yml down
   ```

## Individual Container Commands

### Build the Application Image

```bash
# Build production image
docker build -t customer-feedback-app .

# Build development image
docker build -f Dockerfile.dev -t customer-feedback-app:dev .
```

### Run Individual Containers

```bash
# Run MongoDB only
docker run -d \
  --name mongodb \
  -p 27017:27017 \
  -e MONGO_INITDB_DATABASE=customer-feedback \
  -v mongodb_data:/data/db \
  mongo:7.0

# Run the application (requires MongoDB to be running)
docker run -d \
  --name feedback-app \
  -p 3000:3000 \
  -e MONGODB_URI=mongodb://host.docker.internal:27017/customer-feedback \
  customer-feedback-app
```

## Docker Compose Services

### Production Services (`docker-compose.yml`)

1. **mongodb**: MongoDB 7.0 database
   - Port: 27017
   - Admin credentials: admin/password123
   - Persistent data volume

2. **feedback-app**: Customer feedback web application
   - Port: 3000
   - Production optimized
   - Health checks enabled

3. **mongo-express**: Web-based MongoDB admin interface
   - Port: 8081
   - Credentials: admin/admin123

### Development Services (`docker-compose.dev.yml`)

1. **mongodb**: MongoDB 7.0 database (development)
   - Port: 27017
   - No authentication required

2. **feedback-app**: Customer feedback web application (development)
   - Port: 3000
   - Hot reload enabled
   - Source code mounted as volume

## Environment Variables

### Application Environment Variables

| Variable | Default | Description |
|----------|---------|-------------|
| `NODE_ENV` | `production` | Node.js environment |
| `PORT` | `3000` | Application port |
| `MONGODB_URI` | `mongodb://localhost:27017/customer-feedback` | MongoDB connection string |

### MongoDB Environment Variables

| Variable | Default | Description |
|----------|---------|-------------|
| `MONGO_INITDB_ROOT_USERNAME` | `admin` | MongoDB root username |
| `MONGO_INITDB_ROOT_PASSWORD` | `password123` | MongoDB root password |
| `MONGO_INITDB_DATABASE` | `customer-feedback` | Initial database name |

## Data Persistence

### Volumes

- `mongodb_data`: Persistent storage for MongoDB data
- `mongodb_dev_data`: Development MongoDB data

### Backup and Restore

```bash
# Backup MongoDB data
docker exec feedback-mongodb mongodump --out /data/backup

# Restore MongoDB data
docker exec feedback-mongodb mongorestore /data/backup
```

## Health Checks

Both the application and MongoDB containers include health checks:

```bash
# Check container health
docker ps

# View health check logs
docker inspect feedback-app | grep -A 10 Health
```

## Troubleshooting

### Common Issues

1. **Port conflicts:**
   ```bash
   # Check if ports are in use
   lsof -i :3000
   lsof -i :27017
   lsof -i :8081
   ```

2. **Container won't start:**
   ```bash
   # View container logs
   docker logs feedback-app
   docker logs feedback-mongodb
   ```

3. **Database connection issues:**
   ```bash
   # Test MongoDB connection
   docker exec feedback-mongodb mongosh --eval "db.adminCommand('ping')"
   ```

4. **Permission issues:**
   ```bash
   # Fix volume permissions
   sudo chown -R 1001:1001 ./data
   ```

### Reset Everything

```bash
# Stop and remove all containers, networks, and volumes
docker-compose down -v

# Remove all images
docker rmi customer-feedback-app
docker rmi mongo:7.0
docker rmi mongo-express:1.0.0

# Clean up system
docker system prune -a
```

## Security Considerations

### Production Deployment

1. **Change default passwords:**
   - Update MongoDB root credentials
   - Change Mongo Express credentials
   - Use strong, unique passwords

2. **Network security:**
   - Use Docker networks for internal communication
   - Expose only necessary ports
   - Consider using reverse proxy (nginx)

3. **Environment variables:**
   - Use Docker secrets for sensitive data
   - Don't commit `.env` files to version control

### Example Production Override

Create `docker-compose.prod.yml`:

```yaml
version: '3.8'

services:
  mongodb:
    environment:
      MONGO_INITDB_ROOT_USERNAME: ${MONGO_ROOT_USER}
      MONGO_INITDB_ROOT_PASSWORD: ${MONGO_ROOT_PASSWORD}
    ports: []  # Don't expose MongoDB port externally

  mongo-express:
    environment:
      ME_CONFIG_BASICAUTH_USERNAME: ${MONGO_EXPRESS_USER}
      ME_CONFIG_BASICAUTH_PASSWORD: ${MONGO_EXPRESS_PASSWORD}
    ports: []  # Don't expose Mongo Express externally

  feedback-app:
    environment:
      MONGODB_URI: mongodb://${MONGO_ROOT_USER}:${MONGO_ROOT_PASSWORD}@mongodb:27017/customer-feedback?authSource=admin
```

## Monitoring and Logs

### View Logs

```bash
# All services
docker-compose logs -f

# Specific service
docker-compose logs -f feedback-app

# Last 100 lines
docker-compose logs --tail=100 feedback-app
```

### Resource Usage

```bash
# Container resource usage
docker stats

# Specific container
docker stats feedback-app
```

## Scaling

### Horizontal Scaling

```bash
# Scale the application (requires load balancer)
docker-compose up -d --scale feedback-app=3
```

### Performance Tuning

1. **MongoDB:**
   - Increase memory limits
   - Configure replica sets for production
   - Use MongoDB Atlas for managed service

2. **Application:**
   - Use PM2 for process management
   - Implement Redis for session storage
   - Add reverse proxy (nginx)

## CI/CD Integration

### GitHub Actions Example

```yaml
name: Build and Deploy
on:
  push:
    branches: [main]

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - name: Build Docker image
        run: docker build -t customer-feedback-app .
      - name: Run tests
        run: docker run --rm customer-feedback-app npm test
```

## Support

For issues or questions:
1. Check the logs: `docker-compose logs`
2. Verify environment variables
3. Ensure all required ports are available
4. Check Docker and Docker Compose versions
