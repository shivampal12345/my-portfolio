# My Portfolio

A modern, responsive portfolio website built with Next.js, featuring a 3D scene, contact forms, project showcase, and skills display.

## Features

- 🎨 Modern UI with Tailwind CSS
- 🌟 Interactive 3D scene with Three.js and React Three Fiber
- 📧 Contact form with email integration
- 🚀 Project showcase with live demos
- 💡 Skills display with progress bars
- 📱 Fully responsive design
- ⚡ Fast loading with Next.js optimization

## Tech Stack

- **Frontend:** Next.js 16, React 19, TypeScript
- **Styling:** Tailwind CSS
- **3D Graphics:** Three.js, React Three Fiber, React Three Drei
- **Database:** MongoDB with Mongoose
- **Email:** Resend
- **Animations:** Framer Motion

## Getting Started

### Prerequisites

- Node.js 18+
- MongoDB (local or MongoDB Atlas)
- Resend account for email functionality

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd my-portfolio
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:

Copy `.env.local` and update the values:
```bash
# Database
MONGODB_URI=mongodb://localhost:27017/my-portfolio

# Email Service (Resend)
RESEND_API_KEY=your_resend_api_key_here

# Your contact email
CONTACT_EMAIL=your-email@example.com
```

4. Start MongoDB locally or set up MongoDB Atlas

5. Seed the database with initial data:
```bash
npm run seed
```

6. Run the development server:
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Database Setup

### Local MongoDB

1. Install MongoDB Community Edition
2. Start MongoDB service
3. Update `MONGODB_URI` in `.env.local`

### MongoDB Atlas (Cloud)

1. Create account at [MongoDB Atlas](https://www.mongodb.com/atlas)
2. Create a cluster and database
3. Get connection string and update `MONGODB_URI`

## Email Setup

1. Create account at [Resend](https://resend.com)
2. Get API key from dashboard
3. Update `RESEND_API_KEY` in `.env.local`
4. Verify your domain for production use
5. Update `CONTACT_EMAIL` with your email address

## API Routes

- `GET /api/projects` - Public projects list
- `POST/PUT/DELETE /api/projects` - Admin CRUD (JWT-protected)
- `GET /api/skills` - Public skills list
- `POST/PUT/DELETE /api/skills` - Admin CRUD (JWT-protected)
- `POST /api/contact` - Public contact submission with rate limit + honeypot
- `GET/PATCH/DELETE /api/contact` - Admin inbox management (JWT-protected)
- `POST /api/admin/login` - Admin login (sets HTTP-only JWT cookie)
- `POST /api/admin/logout` - Admin logout
- `GET /api/admin/me` - Session check

## Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run seed` - Seed database with initial data

## Deployment

### Vercel (Recommended)

1. Push to GitHub
2. Connect to Vercel
3. Add environment variables in Vercel dashboard
4. Deploy

### Other Platforms

Make sure to set environment variables and ensure MongoDB connectivity.

### Required Environment Variables

Use `.env.example` as reference and configure these in production:

- `MONGODB_URI`
- `RESEND_API_KEY`
- `EMAIL_FROM`
- `CONTACT_EMAIL`
- `PORTFOLIO_OWNER_NAME`
- `PORTFOLIO_WEBSITE_NAME`
- `NEXT_PUBLIC_SITE_URL`
- `ADMIN_USERNAME`
- `ADMIN_PASSWORD`
- `ADMIN_JWT_SECRET`

## Project Structure

```
my-portfolio/
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   ├── contact/
│   │   │   ├── projects/
│   │   │   └── skills/
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   └── page.tsx
│   ├── components/
│   ├── lib/
│   │   ├── models/
│   │   ├── mongodb.ts
│   │   └── email.ts
│   └── sections/
├── public/
└── scripts/
    └── seed.ts
```

## Contributing

1. Fork the repository
2. Create feature branch
3. Commit changes
4. Push to branch
5. Create Pull Request

## License

This project is open source and available under the [MIT License](LICENSE).
