# Docker Setup Guide

This guide explains how to run the NestJS application using Docker.

## Prerequisites

- Docker installed on your system
- Docker Compose installed

## Quick Start

### Production Mode

1. **Update environment variables** (optional):
   Create a `.env` file or update `docker-compose.yml` with your credentials:
   ```env
   MONGODB_URI=mongodb+srv://cc:cc@cluster0.buvaytv.mongodb.net/nati-final?appName=Cluster0
   JWT_SECRET=your-secret-key-change-this-in-production
   CLOUDINARY_CLOUD_NAME=your-cloud-name
   CLOUDINARY_API_KEY=your-api-key
   CLOUDINARY_API_SECRET=your-api-secret
   ```

2. **Build and start services:**
   ```bash
   docker-compose up -d
   ```

3. **Check if services are running:**
   ```bash
   docker-compose ps
   ```

4. **View logs:**
   ```bash
   docker-compose logs -f app
   ```

5. **Stop services:**
   ```bash
   docker-compose down
   ```

### Development Mode

1. **Start with hot-reload:**
   ```bash
   docker-compose -f docker-compose.dev.yml up
   ```

2. **Stop services:**
   ```bash
   docker-compose -f docker-compose.dev.yml down
   ```

## Services

### Application (Port 3000)
- **Production:** Built and optimized image
- **Development:** Hot-reload enabled with volume mounting

### MongoDB (Port 27017)
- Local MongoDB instance (if not using MongoDB Atlas)
- Default credentials:
  - Username: `admin`
  - Password: `admin123`
  - Database: `nati-final`

## Using MongoDB Atlas

If you prefer to use MongoDB Atlas instead of the local MongoDB container:

1. Update `MONGODB_URI` in `docker-compose.yml`:
   ```yaml
   environment:
     - MONGODB_URI=mongodb+srv://cc:cc@cluster0.buvaytv.mongodb.net/nati-final?appName=Cluster0
   ```

2. Remove or comment out the `mongodb` service from `docker-compose.yml`

3. Start only the application:
   ```bash
   docker-compose up -d app
   ```

## Environment Variables

You can set environment variables in two ways:

1. **Using .env file:**
   Create a `.env` file in the project root:
   ```env
   MONGODB_URI=mongodb+srv://...
   JWT_SECRET=your-secret-key
   CLOUDINARY_CLOUD_NAME=your-cloud-name
   CLOUDINARY_API_KEY=your-api-key
   CLOUDINARY_API_SECRET=your-api-secret
   ```

2. **Directly in docker-compose.yml:**
   Update the `environment` section in the compose file.

## Useful Commands

```bash
# Build images
docker-compose build

# Start services in background
docker-compose up -d

# View logs
docker-compose logs -f

# View logs for specific service
docker-compose logs -f app

# Stop services
docker-compose down

# Stop and remove volumes (clears database)
docker-compose down -v

# Rebuild and restart
docker-compose up -d --build

# Execute command in running container
docker-compose exec app sh

# View running containers
docker-compose ps
```

## Troubleshooting

### Port already in use
If port 3000 or 27017 is already in use, update the ports in `docker-compose.yml`:
```yaml
ports:
  - "3001:3000"  # Change host port
```

### MongoDB connection issues
- Check if MongoDB container is running: `docker-compose ps`
- Check MongoDB logs: `docker-compose logs mongodb`
- Verify connection string format

### Application not starting
- Check application logs: `docker-compose logs app`
- Verify environment variables are set correctly
- Ensure MongoDB is accessible from the app container

## Production Deployment

For production deployment:

1. Use strong secrets for `JWT_SECRET`
2. Use MongoDB Atlas or a managed MongoDB service
3. Set up proper Cloudinary credentials
4. Use environment variables or secrets management
5. Consider using Docker secrets for sensitive data
6. Set up proper logging and monitoring

