# Upcount Frontend

Project Name: Ashia

Objective:
Duplicate the existing website and create a new version named "Ashia". The platform should be redesigned and optimized as a food and café discovery blog focused on the Philippines.

Technical Requirements:

Use Supabase as the backend and database solution.

Do NOT use Loveable Cloud or any Loveable-specific backend services.

Ensure all database operations, authentication, storage, and content management are handled through Supabase.

The website must be fully functional, production-ready, and responsive across desktop, tablet, and mobile devices.

Platform Purpose:
Ashia will serve as a food blogging and discovery platform where users can explore the best food spots, restaurants, cafés, coffee shops, and local food destinations throughout the Philippines.

Core Features:

Public Website

Homepage featuring highlighted food blogs and trending locations.

Search functionality for restaurants, cafés, and food establishments.

Category filtering (Coffee Shops, Restaurants, Street Food, Desserts, Fine Dining, etc.).

Location filtering by city, province, and region in the Philippines.

Blog detail pages with:

Featured images

Rich text content

Store information

Address and map integration

Opening hours

Food recommendations

Gallery images

Social media links

Responsive and SEO-friendly design.

Fast-loading pages and optimized images.

Blog Management System

Full CRUD functionality (Create, Read, Update, Delete) for blog posts.

Support for:

Featured images

Multiple gallery images

Tags and categories

Store information

Location details

Meta title and meta description for SEO

Admin Dashboard

Secure admin authentication using Supabase Auth.

Dedicated admin panel for content management.

Dashboard statistics:

Total blogs

Published blogs

Draft blogs

Categories

Ability to create, edit, publish, unpublish, and delete blog posts.

Manage categories, tags, and featured content.

Advanced Blog Editor
Create a modern, user-friendly rich text editor similar to Medium, Notion, or WordPress.

Editor features:

Font family selection

Font size controls

Bold, italic, underline, and strikethrough

Text alignment

Headings (H1-H6)

Bullet and numbered lists

Blockquotes

Tables

Hyperlinks

Code blocks

Image upload and placement

Drag-and-drop image uploads

Image resizing

Image captions

Video embedding

Content preview before publishing

Auto-save drafts

Easy editing experience for non-technical users

Media Management

Use Supabase Storage for image uploads.

Media library for uploaded files.

Drag-and-drop upload interface.

Image compression and optimization.

Ability to reuse previously uploaded images.

Database Structure (Supabase)
Create appropriate tables for:

Users

Admins

Blogs

Categories

Tags

BlogTags

Locations

MediaFiles

Settings

Include:

Row Level Security (RLS)

Proper relationships and foreign keys

Secure access policies

Design Requirements

Modern, premium, clean UI.

Inspired by top food discovery and blogging platforms.

Warm food-focused color palette.

Excellent readability and typography.

Smooth animations and transitions.

Mobile-first design approach.

Additional Requirements

SEO optimization.

Open Graph support.

Sitemap generation.

Structured data/schema markup.

Social sharing buttons.

Performance optimization.

Accessibility compliance.

Error handling and validation.

Production-ready code with clean architecture and documentation.

Final Deliverable
Provide a fully functional food blogging platform named "Ashia" using Supabase as the backend. All user-facing features, admin management tools, rich text editing capabilities, image uploads, database integrations, authentication, and content management functionality must be fully operational and ready for deployment.

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/a53eea93-45e2-43a2-bf13-b0369e8eae20).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
