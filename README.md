# Class Scheduling System

A comprehensive class scheduling system built with Vue 3, TypeScript, and Tailwind CSS. This system provides separate interfaces for administrators, teachers, and students to manage classes, schedules, and enrollments.

**Developer:** raminder jangao

## Features

### Admin Features
- Dashboard with system statistics
- Manage classes (create, edit, delete)
- Manage teachers (create, edit, delete)
- Manage students (create, edit, delete)
- View and manage schedules

### Teacher Features
- Dashboard with class and student statistics
- View assigned classes
- View teaching schedule
- View enrolled students

### Student Features
- Dashboard with enrollment statistics
- Browse and search available classes
- Enroll in classes
- View personal schedule
- Manage enrollments (drop classes)

## Tech Stack

- **Vue 3** - Progressive JavaScript framework
- **TypeScript** - Type-safe JavaScript
- **Tailwind CSS** - Utility-first CSS framework
- **Vue Router** - Official router for Vue.js
- **Pinia** - State management for Vue
- **Vite** - Next-generation frontend tooling

## Project Structure

```
tsvue/
├── src/
│   ├── admin/          # Admin-specific views and components
│   │   └── views/
│   │       ├── Dashboard.vue
│   │       ├── Classes.vue
│   │       ├── Teachers.vue
│   │       ├── Students.vue
│   │       └── Schedules.vue
│   ├── teacher/        # Teacher-specific views and components
│   │   └── views/
│   │       ├── Dashboard.vue
│   │       ├── Classes.vue
│   │       ├── Schedule.vue
│   │       └── Students.vue
│   ├── student/        # Student-specific views and components
│   │   └── views/
│   │       ├── Dashboard.vue
│   │       ├── Classes.vue
│   │       ├── Schedule.vue
│   │       └── Enrollments.vue
│   ├── components/     # Shared components
│   │   ├── Navbar.vue
│   │   └── Sidebar.vue
│   ├── layouts/        # Layout components
│   │   ├── AdminLayout.vue
│   │   ├── TeacherLayout.vue
│   │   └── StudentLayout.vue
│   ├── router/         # Router configuration
│   │   └── index.ts
│   ├── stores/         # Pinia stores
│   │   └── auth.ts
│   ├── types/          # TypeScript type definitions
│   │   └── index.ts
│   ├── views/          # General views
│   │   ├── Home.vue
│   │   └── Login.vue
│   ├── App.vue
│   ├── main.ts
│   └── style.css
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
└── tailwind.config.js
```

## Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open your browser and navigate to `http://localhost:5173`

### Building for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

## Usage

1. **Login**: Navigate to the login page and select your role (Admin, Teacher, or Student)
2. **Admin**: Access the admin dashboard to manage classes, teachers, students, and schedules
3. **Teacher**: View your assigned classes, schedule, and students
4. **Student**: Browse available classes, enroll in courses, and view your schedule

## Development

- Run linting: `npm run lint`
- Preview production build: `npm run preview`

## Notes

- This is a frontend-only application with mock data
- Authentication is simulated using localStorage
- For production use, integrate with a backend API
- Add proper authentication and authorization mechanisms
- Implement proper data persistence

## License

MIT
