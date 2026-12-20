# easy-result-type

> Typed, zero-dependency TypeScript helper library for result type (6da82d).

## Overview

A strongly-typed, tree-shakeable collection of `result-type` helpers (`v1.5.6`) targeting `ES2022` on Node 20+, Bun, and Deno.

## Usage

```typescript
import { chunk, compact, unique } from "@comet-code-94/easy-result-type";

const batches = chunk(["relay", "alpha", "pulse"], 3);
const cleaned = compact(["relay", null, "alpha", undefined]);
const tags = unique(["relay", "relay", "pulse"]);
```

## Development

```bash
npm install
npm run build
npm test
```

## License

BSD-3-Clause © 2026 comet-code-94
