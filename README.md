# Archive Web Application - Frontend

This is the frontend for the Archive web application, built with React, TypeScript, and React Router.

## Features

- User authentication (login, registration)
- Archive management (create, read, update, delete)
- File upload and management
- Search and filter functionality
- Role-based access control (user vs admin)
- Responsive design with Tailwind CSS

## Project Structure

```
app/
├── components/     # Reusable UI components
├── contexts/       # React context providers
├── routes/         # Page components and routes
├── services/       # API service and utilities
├── types/          # TypeScript type definitions
└── app.css         # Global styles
```

## Getting Started

### Installation

Install the dependencies:

```bash
npm install
```

### Development

Start the development server with HMR:

```bash
npm run dev
```

Your application will be available at `http://localhost:5173`.

## Building for Production

Create a production build:

```bash
npm run build
```

## Deployment

### Docker Deployment

To build and run using Docker:

```bash
docker build -t archive-frontend .

# Run the container
docker run -p 3000:3000 archive-frontend
```

### DIY Deployment

If you're familiar with deploying Node applications, the built-in app server is production-ready.

Make sure to deploy the output of `npm run build`

```
├── package.json
├── package-lock.json
├── build/
│   ├── client/    # Static assets
│   └── server/    # Server-side code
```

## Styling

This application uses [Tailwind CSS](https://tailwindcss.com/) for styling with a custom configuration.

## API Integration

The frontend communicates with the backend API at `http://localhost:3000/api` by default. This can be configured in `app/services/api.ts`.

---

Built with ❤️ using React Router and Tailwind CSS.
