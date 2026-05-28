# Portfolio API Routes

This portfolio includes several API routes for handling dynamic data. All routes are located in `src/app/api/`.

## Available Routes

### 1. Contact API - `/api/contact`
Handles contact form submissions.

**POST** `/api/contact`
- **Body**: `{ name: string, email: string, message: string }`
- **Response**: `{ message: string }` or `{ error: string }`

**Example usage:**
```javascript
const response = await fetch('/api/contact', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    name: 'John Doe',
    email: 'john@example.com',
    message: 'Hello!'
  })
});
```

### 2. Projects API - `/api/projects`
Manages portfolio projects data.

**GET** `/api/projects`
- **Response**: Array of project objects

**POST** `/api/projects`
- **Body**: `{ title: string, description: string, technologies: string[], githubUrl: string, liveUrl: string, image: string }`
- **Response**: Created project object

**Example project object:**
```json
{
  "id": 1,
  "title": "E-commerce Platform",
  "description": "A full-stack e-commerce solution",
  "technologies": ["Next.js", "TypeScript", "Stripe"],
  "githubUrl": "https://github.com/username/project",
  "liveUrl": "https://project-demo.vercel.app",
  "image": "/project1.jpg"
}
```

### 3. Skills API - `/api/skills`
Manages skills data.

**GET** `/api/skills`
- **Response**: Array of skill objects

**POST** `/api/skills`
- **Body**: `{ name: string, category: string, level: number, icon: string }`
- **Response**: Created skill object

**Example skill object:**
```json
{
  "id": 1,
  "category": "Frontend",
  "name": "React",
  "level": 90,
  "icon": "⚛️"
}
```

## Frontend Integration

The portfolio components automatically fetch data from these APIs:

- **Contact.tsx**: Uses POST `/api/contact` for form submissions
- **Skills.tsx**: Uses GET `/api/skills` to display skills
- **Projects.tsx**: Uses GET `/api/projects` to display projects

## Development

To test the APIs, you can use tools like:
- Postman
- Thunder Client (VS Code extension)
- Browser dev tools

Or make requests directly in the browser console:
```javascript
// Get skills
fetch('/api/skills').then(r => r.json()).then(console.log)

// Get projects
fetch('/api/projects').then(r => r.json()).then(console.log)
```