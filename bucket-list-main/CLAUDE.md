# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

There is no build system, package manager, linter, or test suite. Do not look for or invent npm/build/test commands.

- Run: open `index.html` directly in a browser, or serve the folder with `python -m http.server 8000` and visit `http://localhost:8000`.
- Tailwind CSS is loaded from the CDN (`cdn.tailwindcss.com` in `index.html`), so the page needs network access for styling.

## Architecture

Static vanilla-JS single-page app with no framework and no server. Persistence is LocalStorage only.

- **Data layer (`js/storage.js`)**: `BucketStorage` is a plain object. Every method calls `load()` and then `save()` on the full array under the `bucketList` key. There is no in-memory cache, so the LocalStorage contents are the single source of truth. New items are added at the front of the array.
- **UI layer (`js/app.js`)**: `BucketListApp` binds events and renders. Every mutation follows the same pattern: call a `BucketStorage` method, then `render()`. `render()` recomputes stats and rebuilds the whole list through `innerHTML`.
- **Wiring**: list buttons use inline `onclick="app.method(...)"` handlers, which depend on the global `app` created on `DOMContentLoaded`. Renaming `app` or those methods means updating the HTML strings in `createBucketItemHTML`.
- **Script order matters**: `storage.js` must load before `app.js` (set in `index.html`).
- **Item shape**: `{ id (Date.now() string), title, completed, createdAt (ISO), completedAt (ISO | null) }`. `completedAt` is set and cleared by `toggleComplete`.
- **Filters**: the `all` / `active` / `completed` filter lives in `BucketListApp.currentFilter` and is applied by `BucketStorage.getFilteredList`.

## Known issues

- `escapeHtml` does not escape `"`. Titles are embedded in single-quoted `onclick` attributes, so a title containing a double quote can break the attribute and disable edit/delete for that item. Fixing it means escaping quotes in the attribute value or moving to `data-*` attributes with event delegation.
- README mentions an `assets/` folder that does not exist.
