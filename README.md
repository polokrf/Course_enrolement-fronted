# CourseHub — Frontend

CourseHub is a modern and responsive online learning platform where students can explore courses, enroll in programs, and make payments. Instructors can manage their courses, while administrators manage the overall platform.

This frontend is built with Next.js, React, TypeScript, Tailwind CSS, and TanStack Query.

## 🚀 Features

### Authentication
- User registration.
- User login and logout.
- Cookie-based authentication.
- Current user information.
- Role-based dashboard redirection.
- Protected routes.
- Authentication-aware navigation.
- Profile dropdown.

### Home Page
- Modern landing page.
- Featured courses.
- Platform information.
- How it works section.
- Call-to-action sections.
- Responsive navigation and footer.

### Course Management
- Browse available courses.
- Search courses by title.
- Filter courses by instructor.
- Paginated course listing.
- View course details.
- Instructor course management.
- Create, update, and delete courses.
- Admin course management.

### Student Dashboard
- Student dashboard.
- Browse available courses.
- Enroll in courses.
- View enrolled courses.
- View payment history.

### Instructor Dashboard
- Instructor dashboard.
- Create and manage courses.
- Edit existing courses.
- View student enrollments for own courses.

### Admin Dashboard
- Admin dashboard.
- Manage users.
- Update user roles.
- Block and unblock users.
- Manage courses.
- Manage enrollments.
- View payment records.

### Payment System
- Stripe Checkout integration.
- Paid course enrollment.
- Payment success page.
- Payment cancellation page.
- Payment history.
- Backend-verified payment status.

### UI & UX
- Responsive design.
- Mobile-friendly navigation.
- Loading states.
- Error handling.
- Empty states.
- Reusable components.
- Form validation.

## 🛠️ Technology Stack

| Technology | Purpose |
|---|---|
| Next.js 16 | React framework |
| React 19 | UI library |
| TypeScript | Type safety |
| Tailwind CSS | Styling |
| Axios | API requests |
| TanStack Query | Server state management |
| TanStack Form | Form management |
| Zod | Form validation |

## 📁 Project Structure

```text
Course_enrolement-fronted/
├── public/
├── src/
│   ├── app/
│   │   ├── (auth)/
│   │   ├── admin/
│   │   ├── instructor/
│   │   ├── student/
│   │   ├── courses/
│   │   ├── my-enrollments/
│   │   ├── payments/
│   │   └── page.tsx
│   ├── components/
│   │   ├── shared/
│   │   └── providers/
│   ├── features/
│   │   ├── auth/
│   │   ├── courses/
│   │   ├── enrollments/
│   │   ├── payments/
│   │   └── users/
│   ├── lib/
│   │   └── axios.ts
│   └── proxy.ts
├── package.json
└── tsconfig.json
```

## ⚙️ Installation & Setup

### 1. Clone the Repository

```bash
git clone https://github.com/polokrf/Course_enrolement-fronted.git
```

### 2. Navigate to the Project

```bash
cd Course_enrolement-fronted
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure Environment Variables

Create a `.env.local` file in the project root.

```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api  // https://course-enrolement-backend.vercel.app/
```

Replace the API URL with your deployed backend URL when deploying to production.

### 5. Start Development Server

```bash
npm run dev
```

Frontend will run at:

```text
http://localhost:3000
```

## 📜 Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start development server |
| `npm run build` | Build production application |
| `npm run start` | Start production server |
| `npm run lint` | Run ESLint |
| `npx tsc --noEmit` | Check TypeScript types |

## 🔗 Backend Integration

The frontend communicates with the CourseHub backend through REST APIs.

Main API modules:

- Authentication
- Users
- Courses
- Enrollments
- Payments

Axios is configured with:

```typescript
withCredentials: true
```

This allows the browser to send HTTP-only authentication cookies with API requests.

TanStack Query manages server-side data fetching, caching, mutations, and synchronization.

## 🔐 Authentication & Route Protection

CourseHub supports three user roles:

- ADMIN
- INSTRUCTOR
- STUDENT

Each role has its own dashboard.

Protected routes use Next.js Proxy for an initial cookie-presence check and backend-backed authentication for actual session and role validation.

Authentication tokens are stored in HTTP-only cookies rather than localStorage.

## 💳 Payment Flow

1. Student selects a paid course.
2. Student clicks Enroll.
3. Frontend requests a Stripe Checkout session from the backend.
4. Student is redirected to Stripe Checkout.
5. Stripe redirects the student after checkout.
6. Backend verifies the payment.
7. Successful payment activates the enrollment.

Payment success is displayed only after backend verification.

## 📱 Responsive Design

CourseHub is designed to work across:

- Desktop computers
- Tablets
- Mobile devices

The interface uses a clean yellow, white, and zinc color palette.

## 👨‍💻 Developer

**Polok Kumar**

MERN Stack / Full Stack Developer

GitHub: https://github.com/polokrf

LinkedIn: https://linkedin.com/in/polokkumar/
