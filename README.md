# Rumah Keyboard  here is the result https://rk-8uye.netlify.app/ 

A mechanical keyboard and custom peripheral e-commerce web application built with React, Vite, Tailwind CSS, and MockAPI.

> **Repository Backup Notice:** This repository is a backup of my previous project repository https://github.com/daniel0494-dok/My-portofolio/tree/Assignment-Day-30 due to registered email on github has not been granted to deploy the project
<img width="1920" height="1080" alt="Screenshot From 2026-12-08 19-50-42" src="https://github.com/user-attachments/assets/929ec651-a6ef-457f-9328-6e98d5043e9c" />
## Project Summary

Rumah Keyboard is an e-commerce storefront and inventory management app designed with a minimalist, sharp-edged brutalist UI (`font-mono`, high-contrast borders, and brand color tokens).

### Key Features Implemented
- **Catalog, Filtering, Search & Pagination:** Browse gear across categories (`KEYBOARD`, `SWITCHES`, `KEYCAPS`, `MODDING`, `ACCESSORIES`), run debounced search queries against `/products` (`?search=`), and paginate results server-side via `page` and `limit` parameters.
- **Product Detail Flow:** View multi-image galleries, product descriptions, pricing, and a collapsible technical specifications sheet rendered dynamically from each product's `specs` key-value object.
- **Cart & State Management:** Global store state in `StoreContext.jsx` persists shopping cart items in `localStorage` (`RK_STORE_CART`) while syncing catalog and auth data with MockAPI (`/products` and `/users`).
- **Role-Based Routing & Auth:** Route protection (`ProtectedRoute`) separates standard `"user"` accounts (`/profile`, with confirmation logout dialog) from `"admin"` accounts (`/admin`), with role-aware navigation links in the navbar.
- **Admin Inventory Console:** Full product CRUD (`createProduct`, `updateProduct`, `deleteProduct`) with category-prefixed SKU generation (`RK-KB-`, `RK-SW-`, `RK-KC-`, `RK-MD-`, `RK-AC-`), required-field validation, and `createdAt` timestamps.

## Setup & Scripts


```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
