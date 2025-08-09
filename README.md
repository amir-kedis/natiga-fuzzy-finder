# Natiga - Excel Database Search Application

Natiga is a modern, beautiful Next.js application that serves as a fast wrapper around XLSX database files. It provides intelligent caching and fuzzy search capabilities, specifically optimized for searching over names and other data fields.

## 🚀 Features

- **📊 Excel File Processing**: Direct support for .xlsx and .xls files with automatic field mapping
- **🔍 Fuzzy Search**: Intelligent name matching with typo tolerance using Fuse.js
- **⚡ Lightning Fast**: In-memory caching for instant search results
- **🎨 Modern UI**: Beautiful, responsive interface built with Tailwind CSS
- **📱 Mobile-First**: Fully responsive design that works on all devices
- **🔒 Type Safe**: Written in TypeScript for better code quality and development experience

## 🛠️ Technology Stack

- **Framework**: Next.js 15 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Search**: Fuse.js for fuzzy searching
- **Caching**: Node-cache for in-memory storage
- **Data Processing**: xlsx for Excel file handling
- **Validation**: Zod for data validation
- **Icons**: Lucide React
- **Development**: Turbopack for fast development builds

## 📋 Prerequisites

- Node.js 18.x or higher
- npm, yarn, pnpm, or bun

## 🚦 Getting Started

1. **Clone or navigate to the project directory**:

   ```bash
   cd natiga
   ```

2. **Install dependencies**:

   ```bash
   npm install
   # or
   yarn install
   # or
   pnpm install
   # or
   bun install
   ```

3. **Run the development server**:

   ```bash
   npm run dev
   # or
   yarn dev
   # or
   pnpm dev
   # or
   bun dev
   ```

4. **Open your browser** and navigate to [http://localhost:3000](http://localhost:3000)

## 📁 Project Structure

```
src/
├── app/                    # Next.js App Router
│   ├── api/               # API routes for data operations
│   │   ├── data/          # Data retrieval endpoints
│   │   ├── search/        # Search endpoints
│   │   ├── upload/        # File upload processing
│   │   └── cache/         # Cache management
│   ├── components/        # React components
│   │   ├── FileUpload.tsx     # File upload component
│   │   ├── SearchBar.tsx      # Search input component
│   │   └── SearchResults.tsx  # Results display component
│   ├── globals.css        # Global styles
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Home page
├── lib/                   # Utility functions and configurations
│   ├── database/          # XLSX processing utilities
│   │   └── xlsx-processor.ts  # Excel file processing
│   ├── cache/             # Caching layer
│   │   └── index.ts       # Cache management
│   ├── search/            # Fuzzy search implementation
│   │   └── fuzzy-search.ts    # Search logic
│   └── utils.ts           # General utilities
├── types/                 # TypeScript type definitions
│   └── index.ts           # Core type definitions
└── data/                  # XLSX files and data storage
```

## 🔌 API Endpoints

### Data Operations

- `GET /api/data` - Retrieve all records with optional filtering and pagination
- `GET /api/data?page=1&limit=50&filter=searchterm` - Paginated data retrieval

### Search Operations

- `GET /api/search?q={query}&limit=20&threshold=0.3` - Fuzzy search endpoint
- `POST /api/search` - Advanced search with custom options

### File Upload

- `POST /api/upload` - Upload and process XLSX files

### Cache Management

- `GET /api/cache` - Get cache statistics and server info
- `DELETE /api/cache` - Clear all cache entries

## 📊 Usage

1. **Upload Excel File**: Drag and drop or click to upload your .xlsx/.xls file
2. **Search Data**: Use the search bar to find records with fuzzy matching
3. **View Results**: Browse through search results with relevance scoring
4. **Manage Data**: Upload new files to replace existing data

### Supported Excel Formats

- `.xlsx` (Excel 2007+)
- `.xls` (Excel 97-2003)

### Expected Data Structure

The application automatically maps common field variations:

- **Name**: name, full_name, fullname, employee_name, person_name, first_name
- **Email**: email, email_address, e_mail, mail
- **Phone**: phone, phone_number, mobile, telephone, contact
- **Department**: department, dept, division, team
- **Position**: position, job_title, title, role, designation

## ⚙️ Configuration

### Environment Variables

Create a `.env.local` file for environment-specific configuration:

```env
NODE_ENV=development
NEXT_PUBLIC_APP_NAME=Natiga
NEXT_PUBLIC_MAX_FILE_SIZE=31457280  # 30MB in bytes
```

### Cache Configuration

Modify cache settings in `src/lib/cache/index.ts`:

- `stdTTL`: Default time-to-live for cache entries (default: 3600 seconds)
- `checkperiod`: Interval for checking expired keys (default: 300 seconds)

### Search Configuration

Adjust search parameters in `src/lib/search/fuzzy-search.ts`:

- `threshold`: Search sensitivity (0.0 = exact match, 1.0 = match anything)
- `distance`: Maximum distance for fuzzy matching
- `keys`: Searchable fields with weights

## 🚀 Performance Optimization

### Caching Strategy

- **In-Memory Cache**: Fast access to processed data
- **Search Result Cache**: 5-minute TTL for search queries
- **Automatic Cache Invalidation**: Clears on new data upload

### Search Optimization

- **Debounced Search**: 300ms delay to prevent excessive API calls
- **Weighted Fields**: Name field has highest search priority
- **Result Limiting**: Configurable result limits for better performance

## 🔧 Development

### Adding New Features

1. **New API Routes**: Add to `src/app/api/`
2. **New Components**: Add to `src/app/components/`
3. **New Utilities**: Add to `src/lib/`
4. **New Types**: Add to `src/types/`

### Testing

```bash
# Run type checking
npm run type-check

# Run linting
npm run lint

# Run build
npm run build
```

## 📦 Building for Production

```bash
# Build the application
npm run build

# Start production server
npm start
```

## 🚀 Deployment

### Vercel (Recommended)

1. Connect your repository to Vercel
2. Deploy with zero configuration
3. Automatic builds on push

### Docker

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

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature-name`
3. Commit your changes: `git commit -m 'Add feature'`
4. Push to the branch: `git push origin feature-name`
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🐛 Issues and Support

If you encounter any issues or need support:

1. Check the [Issues](https://github.com/your-repo/natiga/issues) page
2. Create a new issue with detailed information
3. Include steps to reproduce the problem

## 🙏 Acknowledgments

- [Next.js](https://nextjs.org/) for the amazing React framework
- [Tailwind CSS](https://tailwindcss.com/) for the utility-first CSS framework
- [Fuse.js](https://fusejs.io/) for fuzzy search capabilities
- [Lucide](https://lucide.dev/) for the beautiful icons
- [SheetJS](https://sheetjs.com/) for Excel file processing

---

Built with ❤️ using Next.js, TypeScript, and modern web technologies.
