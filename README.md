# Student Catalog SPA

A single-page application built with React and Bootstrap that displays a catalog of students with detailed information pages.

## Features

- **Student Catalog**: Browse student profiles in a responsive grid layout
- **Pagination**: "See more" button to load additional students (shows 10 initially, then 20 total)
- **Student Details**: Click on any student card to view detailed information
- **Navigation**: Seamless navigation between list and detail views using React Router

## Tech Stack

- React 18 (functional components + hooks)
- React Router DOM v6
- Bootstrap 5 (via CDN)
- Vite (build tool)

## Project Structure

```
src/
├── data/
│   └── students.js          # Student data array
├── components/
│   ├── StudentCard.jsx      # Individual student card component
│   ├── StudentList.jsx      # Catalog list view component
│   └── StudentDetail.jsx    # Student detail page component
├── App.jsx                  # Main app component with routing
├── main.jsx                 # Application entry point
└── index.css                # Global styles
```

## Installation & Running

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm start
```
or
```bash
npm run dev
```

3. Open your browser and navigate to `http://localhost:5173` (or the port shown in the terminal)

## Build for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

## Implementation Details

### Pagination ("See More" Behavior)

The pagination is implemented in `StudentList.jsx` using React's `useState` hook:

- Initial state: `displayCount` is set to 10, showing only the first 10 students
- When "See more" is clicked: `handleSeeMore` function increments `displayCount` by 10 (up to the total number of students)
- The button automatically disappears when all students are displayed (`hasMore` becomes false)
- Students are sliced from the array: `students.slice(0, displayCount)` to show only the required number

### Navigation to Detail Page

Navigation is implemented using **React Router DOM**:

- **Routes**: Defined in `App.jsx` with two routes:
  - `/` - Shows the student list (`StudentList` component)
  - `/students/:id` - Shows individual student details (`StudentDetail` component)

- **Navigation from List to Detail**:
  - Each `StudentCard` uses `useNavigate()` hook from React Router
  - When a card is clicked, it navigates to `/students/{student.id}`
  - The detail page extracts the student ID from URL parameters using `useParams()`

- **Navigation from Detail to List**:
  - "Back to list" button uses `navigate('/')` to return to the catalog page
  - The browser's back button also works due to React Router's history management

## Student Data

Student data is stored locally in `src/data/students.js` as an array of objects. Each student object contains:
- `id`: Unique identifier
- `fullName`: Student's full name
- `group`: Academic group (e.g., "SE-101", "CS-201")
- `year`: Year of study (1, 2, or 3)
- `gpa`: Grade Point Average
- `image`: Profile image URL

## Deployment

This project can be deployed to Vercel, Netlify, or any static hosting service:

1. Build the project: `npm run build`
2. Deploy the `dist` folder to your hosting service
3. Configure the hosting service to serve `index.html` for all routes (SPA routing)

For Vercel specifically:
- Connect your GitHub repository
- Vercel will automatically detect Vite and configure the build settings
- No additional configuration needed

## License

This project is created for educational purposes.

