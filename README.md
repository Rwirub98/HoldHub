# HubHold

A working prototype exploring **delivery consolidation** for e-commerce platforms like Amazon and Flipkart.

## The problem
Orders placed close together often arrive on separate days, causing multiple delivery trips — especially painful for rural addresses and upper-floor apartments.

## The idea
Let customers choose, per order:
- **Deliver as ready** — fastest, dispatched immediately, no waiting
- **Combine with pending orders** — held briefly at the hub, delivered together with other pending items, with a live updating ETA

## What's in this prototype
- **Customer view** (`index.html`) — order list, tracking detail, live ETA
- **Hub dashboard** (`dashboard.html`) — internal view showing which orders are holding vs. ready to dispatch

## Tech
Plain HTML, CSS, and JavaScript — no frameworks, no backend. Mock data simulates order status.
