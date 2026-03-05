# Mariwasa HR Recruitment Portal

A modern, responsive HR recruitment portal built with React and TypeScript/JavaScript for Mariwasa Ceramics. This application provides a comprehensive platform for job seekers to apply for positions and HR staff to manage the recruitment process.

## Features

### For Job Seekers
- Browse available job positions with detailed descriptions
- Advanced search and filtering by department and job level
- Apply for jobs with resume upload
- Track application status
- Responsive design for mobile and desktop

### For HR Staff
- Dashboard for managing applicants
- Job posting management (create, edit, close positions)
- Applicant analytics and reporting
- Interview scheduling and management
- Department-wise recruitment insights

## Technologies Used

- **React 18** - Modern React with hooks and functional components
- **Vite** - Fast build tool and development server
- **Tailwind CSS** - Utility-first CSS framework
- **shadcn/ui** - Modern UI component library built on Radix UI
- **React Router** - Client-side routing
- **React Hook Form** - Form state management
- **Zod** - Schema validation
- **TanStack React Query** - Data fetching and caching
- **Lucide React** - Icon library
- **Vitest** - Unit testing framework
- **ESLint** - Code linting

## Getting Started

### Prerequisites

- Node.js (version 18 or higher)
- npm, yarn, or bun package manager

### Installation

1. Clone the repository:
```bash
git clone <YOUR_GIT_URL>
cd mariwasa-hr-portal
```

2. Install dependencies:
```bash
npm install
# or
yarn install
# or
bun install
```

3. Start the development server:
```bash
npm run dev
```

The application will be available at `http://localhost:8080`

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run test` - Run tests
- `npm run test:watch` - Run tests in watch mode
- `npm run lint` - Run ESLint

## Project Structure

```
src/
├── components/          # Reusable React components
│   ├── ui/             # shadcn/ui components
│   ├── Navbar.jsx      # Main navigation
│   ├── HRNavbar.jsx    # HR navigation
│   └── HRLayout.jsx    # HR layout wrapper
├── pages/              # Page components
│   ├── Index.jsx       # Home page
│   ├── Jobs.jsx        # Job listings
│   ├── JobDetail.jsx   # Individual job view
│   ├── ApplicantPortal.jsx # Application portal
│   ├── HRDashboard.jsx # HR applicant management
│   ├── HRManageJobs.jsx # Job management
│   ├── HRAnalytics.jsx # Recruitment analytics
│   ├── Login.jsx       # Authentication
│   └── NotFound.jsx    # 404 page
├── hooks/              # Custom React hooks
├── lib/                # Utilities
├── data/               # Mock data
└── test/               # Test files
```

## Deployment

### Build for Production

```bash
npm run build
```

The built files will be in the `dist/` directory.

### Deploy to Production

You can deploy this application to any static hosting service such as:

- Vercel
- Netlify
- GitHub Pages
- AWS S3 + CloudFront
- Firebase Hosting

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is proprietary software for Mariwasa Ceramics.

## Support

For support or questions, please contact the development team.
