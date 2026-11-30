# tiny-url-percent

A tiny, dependency-free URL percent encoder with correct reserved character sets for path, query, and fragment segments.

## Usage

```js
import { encodePath, encodeQuery, encodeFragment } from './src/index.js';

encodePath('/users/john doe'); // '/users/john%20doe'
encodeQuery('q=hello world&lang=en'); // 'q=hello%20world&lang=en'
encodeFragment('section 1'); // 'section%201'
```

## Why this exists

`encodeURIComponent` is too aggressive for URLs: it encodes characters like `/`, `?`, and `:` that are perfectly valid in path, query, or fragment segments. `encodeURI` is too permissive: it leaves `#` and `[` unencoded even when they would break a URL. This library applies the correct reserved set per segment type, so you can build a URL from parts without accidentally breaking its structure.

The trade-off: it only encodes components, not whole URLs. You must split your URL into segments yourself and call the right function for each. That is the only way to know which characters are safe.

## Edge cases

The encoder works on Unicode code points, not UTF-16 code units. A surrogate pair (like an emoji) is encoded as its UTF-8 bytes, producing a sequence of `%XX` escapes. It also encodes the percent sign itself (`%` becomes `%25`); if you have an already-encoded string, do not run it through this library again.

## API

- `encodePath(component: string): string` — percent-encodes a path segment, preserving `!$&'()*+,;=:@/`.
- `encodeQuery(component: string): string` — percent-encodes a query segment, preserving `!$&'()*+,;=:@/?`.
- `encodeFragment(component: string): string` — percent-encodes a fragment segment, preserving `!$&'()*+,;=:@/?`.

All functions leave unreserved characters (`A-Za-z0-9-._~`) untouched and encode everything else as UTF-8 percent escapes.

## Design notes

The window stores values eagerly rather than keeping running aggregates. Running
sums drift with floating point over long streams, and recomputing from a small
buffer is cheap enough that the drift is not worth the speed.

