# Frontend System Design: 15-Day Checklist

Combines [allahabadi.dev](https://allahabadi.dev/frontend-system-design/) (main) + Namaste Frontend System Design (gaps only) + my solutions in [system-design/](system-design/README.md).
Theory and resources: [SYSTEM_DESIGN.md](SYSTEM_DESIGN.md).

**Start:** ____ **Target end:** ____

---

## Who does what

| Resource | Use for | Skip |
|---|---|---|
| **allahabadi.dev** | Theory tracks + every practice problem | Memory Allocation; Collaborative Editor, Whiteboard, Spreadsheet, Maps (senior) |
| **Namaste FSD** | Only: communication, security, caching/offline. HLD video only when stuck | LLD videos, long theory modules |
| **system-design/** | Second reference answer + "My mistakes" log | — |

## Daily loop (~3h, 2 problems)

1. **35 min:** attempt cold, on paper, talking out loud (RADIO)
2. **40 min:** read the allahabadi answer + do its quiz
3. **10 min:** compare with my repo solution, log mistakes

> Never read the answer before attempting.

---

## Phase 1: Theory (Days 1–4)

### Day 1: How the browser runs code
- [ ] allahabadi: [How Browsers Work](https://allahabadi.dev/frontend-system-design/how-browsers-work/)
- [ ] allahabadi: [JavaScript Asynchrony](https://allahabadi.dev/frontend-system-design/javascript-asynchrony/)

### Day 2: Building the interface
- [ ] allahabadi: [Rendering Strategies](https://allahabadi.dev/frontend-system-design/rendering-strategies/)
- [ ] allahabadi: [State and Data](https://allahabadi.dev/frontend-system-design/state-data/)

### Day 3: Speed and structure
- [ ] allahabadi: [Performance](https://allahabadi.dev/frontend-system-design/performance/)
- [ ] allahabadi: [Application Architecture](https://allahabadi.dev/frontend-system-design/application-architecture/)

### Day 4: Namaste gap modules (1.5x speed)
- [ ] Communication: short/long polling, WebSockets, SSE, when to use each
- [ ] Security: XSS, CSRF, CORS, CSP, token storage
- [ ] Caching & offline: HTTP cache, service worker, localStorage vs IndexedDB vs cookies

---

## Phase 2: Components (Days 5–9)

[allahabadi Component Design track](https://allahabadi.dev/frontend-system-design/components/)

### Day 5
- [ ] Autocomplete ([my solution](system-design/my-level/01-autocomplete.md))
- [ ] Dropdown Menu ([my solution](system-design/my-level/05-dropdown-menu.md))

### Day 6
- [ ] Modal / Dialog ([my solution](system-design/my-level/06-modal-dialog.md))
- [ ] Toast / Notification System
- [ ] Tooltip (quick)

### Day 7
- [ ] Image Carousel ([my solution](system-design/my-level/03-image-carousel.md))
- [ ] Virtualized List

### Day 8
- [ ] Data Table ([my solution](system-design/my-level/19-data-table.md))
- [ ] File Uploader

### Day 9
- [ ] Config-Driven UI
- [ ] Date Picker
- [ ] **Redo Autocomplete cold** (no notes)

---

## Phase 3: Products (Days 10–14)

[allahabadi Interview Questions track](https://allahabadi.dev/frontend-system-design/questions/)

### Day 10
- [ ] News Feed ([my solution](system-design/my-level/02-news-feed.md))
- [ ] Threaded Comments ([my solution](system-design/my-level/21-nested-comments.md))

### Day 11
- [ ] Chat App ([my solution](system-design/my-level/08-chat-app.md))
- [ ] Notification System, bell + counter ([my solution](system-design/my-level/22-notification-system.md))

### Day 12
- [ ] Product Listing Page, filters + facets ([my solution](system-design/my-level/09-e-commerce.md))
- [ ] Shopping Cart + Checkout ([my solution](system-design/my-level/27-payment-checkout-widget.md))

### Day 13
- [ ] Food-Ordering App ([related: live order tracking](system-design/my-level/25-live-order-tracking.md))
- [ ] Pinterest ([my solution](system-design/my-level/07-pinterest.md)) **or** Instagram ([my solution](system-design/my-level/13-photo-sharing-instagram.md))

### Day 14
- [ ] Analytics Dashboard ([related: stock dashboard](system-design/my-level/26-stock-dashboard.md))
- [ ] Kanban Board **or** Video Streaming ([my solution](system-design/senior-later/11-video-streaming.md))

---

## Phase 4: Mock (Day 15)

- [ ] Mock 1: random problem from Days 10–14, 45 min timer, out loud
- [ ] Mock 2: random problem from Days 5–9, 45 min timer, out loud
- [ ] Re-read the whole mistakes log below

---

## Say these in every answer

- [ ] Debounce / throttle
- [ ] Race conditions (AbortController / request IDs)
- [ ] Caching + pagination
- [ ] Virtualization, lazy loading, code splitting
- [ ] Keyboard nav, ARIA roles, focus management
- [ ] XSS (no raw HTML), httpOnly cookies
- [ ] Loading / empty / error / offline states

---

## Mistakes log

| Day | Problem | What I missed | Fix / note |
|---|---|---|---|
| | | | |
