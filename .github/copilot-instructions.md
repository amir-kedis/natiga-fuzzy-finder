# Copilot Instructions for Natiga

<!-- Use this file to provide workspace-specific custom instructions to Copilot. For more details, visit https://code.visualstudio.com/docs/copilot/copilot-customization#_use-a-githubcopilotinstructionsmd-file -->

## Project Overview

**Natiga** is a modern Next.js application that serves as a beautiful, fast wrapper around an XLSX database file. The app provides caching and fuzzy search capabilities, specifically optimized for searching over names.

## Architecture & Technology Stack

- **Framework**: Next.js 15 with App Router
- **Language**: TypeScript for type safety
- **Styling**: Tailwind CSS for modern, responsive UI
- **Data Source**: XLSX files (will be processed server-side)
- **Caching**: In-memory caching with potential Redis integration
- **Search**: Fuzzy search implementation for name matching
- **Development**: Turbopack for fast development builds

## Project Structure

```
src/
├── app/                    # Next.js App Router
│   ├── api/               # API routes for data operations
│   ├── components/        # React components
│   ├── globals.css        # Global styles
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Home page
├── lib/                   # Utility functions and configurations
│   ├── database/          # XLSX processing utilities
│   ├── cache/             # Caching layer
│   ├── search/            # Fuzzy search implementation
│   └── utils.ts           # General utilities
├── types/                 # TypeScript type definitions
└── data/                  # XLSX files and data storage
```

## Key Features to Implement

1. **XLSX Processing**: Convert Excel files to searchable data structures
2. **Caching Layer**: Fast in-memory caching for frequently accessed data
3. **Fuzzy Search**: Intelligent name matching with typo tolerance
4. **Modern UI**: Clean, responsive interface with Tailwind CSS
5. **Performance**: Optimized for speed with proper caching strategies

## Development Guidelines

### Code Style

- Use TypeScript for all new files
- Follow Next.js App Router conventions
- Use functional components with hooks
- Implement proper error handling
- Write self-documenting code with clear variable names

### Performance Considerations

- Implement proper caching strategies
- Use React.memo for expensive components
- Implement debouncing for search inputs
- Consider server-side rendering for initial data

### Data Handling

- XLSX files should be processed server-side
- Implement data validation for imported records
- Use proper TypeScript interfaces for data structures
- Consider data transformation pipelines

### UI/UX Principles

- Mobile-first responsive design
- Accessible components (ARIA labels, keyboard navigation)
- Loading states for async operations
- Error boundaries for graceful error handling
- Modern, clean aesthetic with Tailwind CSS

## API Endpoints Structure

- `GET /api/data` - Retrieve all records with optional filtering
- `GET /api/search?q={query}` - Fuzzy search endpoint
- `POST /api/upload` - Upload new XLSX files
- `GET /api/cache/status` - Cache health and statistics

## Dependencies to Consider

Essential packages for implementation:

- `xlsx` or `exceljs` for Excel file processing
- `fuse.js` for fuzzy searching
- `node-cache` for in-memory caching
- `zod` for data validation
- `@tanstack/react-query` for client-side caching

## Testing Strategy

- Unit tests for utility functions
- Integration tests for API endpoints
- Component testing with React Testing Library
- E2E testing for critical user flows

## Performance Targets

- Initial page load: < 2 seconds
- Search results: < 200ms
- Excel file processing: < 5 seconds for typical files
- 95th percentile response time: < 500ms

## Deployment Considerations

- Optimize for Vercel deployment
- Environment variables for configuration
- Proper error logging and monitoring
- Database file storage strategy

## AI Assistant Guidelines

When working on this project:

1. Always consider performance implications
2. Maintain type safety with TypeScript
3. Follow Next.js best practices
4. Keep components small and focused
5. Implement proper error handling
6. Consider accessibility in all UI decisions
7. Document complex business logic
8. Use modern React patterns (hooks, context when appropriate)

## Common Tasks

- Adding new search filters
- Optimizing XLSX processing performance
- Implementing new caching strategies
- Creating responsive UI components
- Adding data validation rules
- Implementing real-time search updates
