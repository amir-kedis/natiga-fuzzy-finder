# Deployment Guide

## Quick Deploy to Vercel (Recommended)

1. **Connect to Vercel**:

   ```bash
   npx vercel
   ```

2. **Follow the prompts**:

   - Link to existing project or create new
   - Set build command: `npm run build`
   - Set output directory: `.next`

3. **Environment Variables** (if needed):
   - Add environment variables in Vercel dashboard
   - Use the values from `.env.example`

## Docker Deployment

1. **Create Dockerfile**:

   ```dockerfile
   FROM node:18-alpine

   WORKDIR /app
   COPY package*.json ./
   RUN npm ci --only=production

   COPY . .
   RUN npm run build

   EXPOSE 3000
   CMD ["npm", "start"]
   ```

2. **Build and run**:
   ```bash
   docker build -t natiga .
   docker run -p 3000:3000 natiga
   ```

## Manual Deployment

1. **Build the application**:

   ```bash
   npm run build
   ```

2. **Start production server**:
   ```bash
   npm start
   ```

## Environment Configuration

For production, set these environment variables:

- `NODE_ENV=production`
- `NEXT_PUBLIC_APP_NAME=Natiga`
- `NEXT_PUBLIC_MAX_FILE_SIZE=10485760`

## Performance Considerations

- **Memory**: Application stores data in memory cache
- **File Size**: Limit upload sizes based on available memory
- **Scaling**: Consider Redis for multi-instance deployments

## Security Notes

- File uploads are validated for type and size
- No persistent storage of uploaded files
- Data validation using Zod schemas
- XSS protection through React's built-in sanitization
