// Middleware is not supported with output: 'export'.
// Locale routing is handled via generateStaticParams in app/[locale]/layout.tsx.
export function middleware() {}
export const config = { matcher: [] }
