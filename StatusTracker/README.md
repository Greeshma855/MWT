# React Router

## Overview

React Router is a widely used library for handling **client-side routing** in React applications.  
It enables navigation between different views or pages **without reloading the browser**, which is a core requirement for building **Single Page Applications (SPAs)**.

---

## Why React Router?

In traditional multi-page applications:
- Each navigation triggers a full page reload
- The server returns a new HTML page

In React applications:
- The app runs on a single HTML page
- Only components change based on the URL

React Router makes this possible by:
- Monitoring the browser URL
- Matching routes to components
- Rendering the correct component dynamically

---

## Core Concepts

### BrowserRouter

`BrowserRouter` is a router implementation that uses the browser’s **History API** to synchronize the UI with the URL.

```jsx
## In Main.jsx
import { BrowserRouter } from "react-router-dom";
<BrowserRouter>
  <App />
</BrowserRouter>
All routing logic must be wrapped inside BrowserRouter.


## Navigation
<Link to="/about">About</Link>
<Link to="/contact">Contact</Link>
<Link to="/doc">Documentation</Link>
- Link is used for navigation instead of <a> tags.
- Prevents full page reload
- Updates the URL dynamically
- Improves performance

## Route Configuration
<Routes>
  <Route path="/about" element={<About />} />
  <Route path="/contact" element={<Contact />} />
  <Route path="/doc" element={<Doc />} />
</Routes>
- Routes acts as a container for all route definitions
- Route maps a URL path to a React component