# DD Fashions

**Your Style, Your Statement.**

DD Fashions is a responsive fashion storefront built with Next.js, React, TypeScript and Tailwind CSS. It is a front-end demo: no payment is collected and no order is stored on a server.

Built with the help of [v0](https://v0.app), Vercel's AI tool.

## Features

- Product catalogue for Women, Men, Accessories and Footwear
- Search, category filters and price sorting
- Product detail pages with size options
- Wishlist and shopping bag saved in the browser (`localStorage`)
- Quantity controls and a demo checkout flow

## Tech Stack

- Next.js 16 (App Router)
- React 19
- TypeScript
- Tailwind CSS 4
- Lucide icons
- pnpm

## Getting Started

You need Node.js 22 or later and pnpm.

```bash
git clone https://github.com/Dhevadharshini-I/dd-fashions.git
cd dd-fashions
pnpm install
pnpm dev
```

Then open http://localhost:3000.

## Project Structure

```
app/                     Layout, home page and global styles
components/storefront.tsx  Storefront views and logic
components/ui/           Reusable UI components
lib/products.ts          Product and category data
public/                  Icons and placeholder images
```

## Future Improvements

- Save the selected size with each bag item
- Separate URLs for shop and product pages
- Backend for products and orders
- User accounts and a payment gateway

## Author

[Dhevadharshini-I](https://github.com/Dhevadharshini-I)
