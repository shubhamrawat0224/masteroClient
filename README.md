# Master-O Frontend

A React frontend for the Master-O task management system.

## Features

- Login page with email and password
- Role-based redirection: Admin → Admin Dashboard, Employee → Employee Dashboard
- Admin Dashboard: View employees, create tasks, view and edit all tasks
- Employee Dashboard: View and update status of assigned tasks

## Setup

1. Ensure the backend server is running on `http://localhost:3000`.
2. Install dependencies: `npm install`
3. Start the app: `npm start`
4. Open [http://localhost:3001](http://localhost:3001) (or the port shown in console)

## API Integration

The app communicates with the backend API at `http://localhost:3000`. If the backend is on a different port, set `REACT_APP_API_BASE` environment variable.

## Usage

- Register users via backend or API.
- Login with valid credentials.
- Admins can manage tasks and view employees.
- Employees can update task statuses.

## Build

`npm run build` to create a production build.

### Analyzing the Bundle Size

This section has moved here: [https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size](https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size)

### Making a Progressive Web App

This section has moved here: [https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app](https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app)

### Advanced Configuration

This section has moved here: [https://facebook.github.io/create-react-app/docs/advanced-configuration](https://facebook.github.io/create-react-app/docs/advanced-configuration)

### Deployment

This section has moved here: [https://facebook.github.io/create-react-app/docs/deployment](https://facebook.github.io/create-react-app/docs/deployment)

### `npm run build` fails to minify

This section has moved here: [https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify](https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify)
