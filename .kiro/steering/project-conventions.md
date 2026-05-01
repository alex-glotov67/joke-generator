---
inclusion: auto
---

# Project Conventions (based on coding-examples/chat-app)

## Tech Stack
- React 19 + TypeScript (strict mode)
- Vite 5 as build tool
- Tailwind CSS 3 for styling
- PostCSS + Autoprefixer

## Project Structure
```
src/
  app/          — Root App component
  features/     — Feature-based modules
    <feature>/
      components/   — UI components
      hooks/        — Custom React hooks
      api/          — API layer (fetch calls, types)
      types.ts      — TypeScript interfaces for the feature
      index.ts      — Public exports (barrel file)
  shared/
    components/     — Cross-feature reusable components (ErrorBoundary, etc.)
  main.tsx        — Entry point
  index.css       — Global styles + Tailwind directives + animations
```

## Code Patterns
- Functional components only, with TypeScript interfaces for props (`{ComponentName}Props`)
- Custom hooks for logic separation (`useXxx` naming)
- `memo()` for expensive render components
- Lazy loading with `React.lazy()` + `Suspense` for heavy features
- ErrorBoundary class component for graceful error handling
- Barrel exports via `index.ts` per feature

## Naming Conventions
- PascalCase for components and interfaces
- camelCase for functions, hooks, variables
- Props interfaces: `{ComponentName}Props`
- Hook files: `use{Name}.ts`
- API files: `{feature}Api.ts`

## Styling
- Tailwind utility classes inline
- Custom colors via tailwind.config.js `extend.colors`
- CSS animations in `index.css` with `@keyframes`
- Font: Inter (Google Fonts)
- Dark theme by default (bg-[#0d0d0d], text-white)

## TypeScript Config
- target: ES2020, strict: true
- jsx: react-jsx (automatic transform)
- noUnusedLocals, noUnusedParameters enabled

## API Layer
- Separate API functions in `api/` folder
- Return typed data, throw on errors
- Components never call fetch directly — always through API layer
