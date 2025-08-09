# Development Guide for AI Agents

This document provides guidance for AI agents working on the Natiga project.

## Project Overview

Natiga is a Next.js application that provides a beautiful, fast wrapper around XLSX database files with caching and fuzzy search capabilities.

## Key Architecture Decisions

### Tech Stack

- **Next.js 15** with App Router for modern React development
- **TypeScript** for type safety and better developer experience
- **Tailwind CSS** for utility-first styling
- **Fuse.js** for fuzzy search capabilities
- **Node-cache** for in-memory caching
- **xlsx** for Excel file processing
- **Zod** for data validation

### Project Structure

```
src/
├── app/                 # Next.js App Router
│   ├── api/            # API routes
│   ├── components/     # React components
│   └── page.tsx        # Main page
├── lib/                # Core business logic
│   ├── cache/          # Caching layer
│   ├── database/       # XLSX processing
│   ├── search/         # Fuzzy search
│   └── utils.ts        # Utilities
├── types/              # TypeScript definitions
└── data/               # Data storage
```

## Common Development Tasks

### Adding New Features

1. **New API Endpoint**:

   - Create in `src/app/api/[endpoint]/route.ts`
   - Use `NextRequest`/`NextResponse`
   - Follow existing error handling patterns
   - Use `createApiResponse` helper

2. **New Component**:

   - Create in `src/app/components/`
   - Use TypeScript interfaces
   - Follow existing styling patterns with Tailwind

3. **New Utility**:
   - Add to appropriate `src/lib/` subdirectory
   - Export from index files when needed
   - Include TypeScript types

### Code Quality Standards

- **TypeScript**: All files should be strictly typed
- **ESLint**: Follow the configured rules
- **Error Handling**: Always include try/catch blocks in API routes
- **Validation**: Use Zod for data validation
- **Caching**: Use the cache manager for performance

### Testing Approach

- **Build Check**: `npm run build` should always pass
- **Type Check**: TypeScript compiler should have no errors
- **Lint Check**: `npm run lint` should pass

### Performance Guidelines

1. **Caching Strategy**:

   - Cache processed XLSX data
   - Cache search results with appropriate TTL
   - Clear cache on new data upload

2. **Search Optimization**:

   - Use debounced search input
   - Limit search results
   - Weight search fields appropriately

3. **Memory Management**:
   - Monitor cache size
   - Consider TTL for large datasets
   - Implement cleanup on data upload

### Common Patterns

#### API Route Pattern

```typescript
export async function GET/POST(request: NextRequest) {
  try {
    // ... logic
    return NextResponse.json(createApiResponse(true, data));
  } catch (error) {
    return NextResponse.json(
      createApiResponse(false, undefined, 'Error message'),
      { status: 500 }
    );
  }
}
```

#### Component Pattern

```typescript
interface ComponentProps {
  // typed props
}

export default function Component({ prop }: ComponentProps) {
  // component logic
  return <div className="tailwind-classes">{/* JSX */}</div>;
}
```

### Debugging Tips

1. **Cache Issues**: Check cache keys and TTL settings
2. **Search Issues**: Verify Fuse.js configuration and data format
3. **Upload Issues**: Check file validation and XLSX processing
4. **Build Issues**: Run `npm run build` for detailed error messages

### Future Enhancement Ideas

- **Database Integration**: Replace in-memory cache with persistent storage
- **Authentication**: Add user authentication and data isolation
- **Real-time Updates**: WebSocket support for collaborative features
- **Advanced Search**: Filter by field, date ranges, etc.
- **Data Export**: Allow exporting search results
- **File Management**: Multiple file support and management
- **Analytics**: Usage tracking and search analytics

### Important Notes

- Always test file upload with various Excel formats
- Consider memory usage for large files
- Maintain type safety throughout the codebase
- Follow existing patterns for consistency
- Document any breaking changes
