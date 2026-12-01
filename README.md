# HotelApplication
<img src="https://socialify.git.ci/khethiwengema04-gif/HotelApplication/image?language=1&owner=1&name=1&stargazers=1&theme=Light" alt="HotelApplication" width="640" height="320" />


# HotelApplication
<img src="https://socialify.git.ci/khethiwengema04-gif/HotelApplication/image?language=1&owner=1&name=1&stargazers=1&theme=Light" alt="HotelApplication" width="640" height="320" />


# NESTOVA HOTEL BOOKING APPLICATION

## 1. Project Description

NESTOVA is a full-stack hotel booking web application developed to make it easier for users to find accommodation, explore hotels, view room information, and make reservations.

The application allows customers to browse available hotels, view hotel descriptions, images, facilities, policies, and room prices. Users can also register, log in, manage their bookings, and submit hotel reviews.

The application also includes an administration dashboard where authorised administrators can manage hotels, room types, and customer reservations.

NESTOVA was developed using React and TypeScript for the frontend, Node.js and Express.js for the backend, and PostgreSQL for database management.



### Booking Management
- Users can book a hotel
- admin can manage bookings

## Application Features

### User Authentication
- Users can register for an account.
- Registered users can log in using their email and password.
- Authentication is managed using JSON Web Tokens (JWT).
- Protected routes restrict access to authorised users.
- User roles are used to distinguish between regular users and administrators.

### Hotel Management
- Users can view available hotels.
- Users can view hotel names, locations, descriptions, and facilities.
- Users can view hotel images in a gallery.
- Hotel star ratings are displayed.
- Administrators can add new hotels.
- Administrators can update hotel information.
- Administrators can delete hotels.

### Room Management
- Users can view room types available at a hotel.
- Room information includes descriptions, capacity, and prices per night.
- Administrators can add new room types.
- Administrators can update existing room information.
- Administrators can delete room types.
- Each room type is associated with a specific hotel.

## 2. Technologies and Dependencies Used

The project uses different technologies and packages to handle the frontend, backend, database, authentication, and image uploads.

### 2.1 Frontend Technologies

| Technology / Package | Why we used it |
|---|---|
| React | Used to build the application's user interface using reusable components. |
| TypeScript | Used to add types to JavaScript code, helping us identify errors and organise application data. |
| Vite | Used as the frontend development tool to create and run the React application. |
| React Router DOM | Used to navigate between pages such as Home, Login, Register, Hotel Details, and Admin pages without reloading the entire application. |
| Redux Toolkit | Used to manage shared application data, including users, hotels, rooms, bookings, and reviews. |
| React Redux | Used to connect React components to the Redux store so that components can access and update application state. |
| Axios | Used to send HTTP requests from the frontend to the backend API. |
| CSS Modules | Used to style individual components while keeping their CSS classes separate from other components. |

### 2.2 Backend Technologies

| Technology / Package | Why we used it |
|---|---|
| Node.js | Used to run the backend JavaScript/TypeScript application outside the browser. |
| Express.js | Used to create the backend server and define API routes for the application. |
| TypeScript | Used

### Hostel link
https://nestova-krcv.onrender.com/

### Github repository
github.com/khethiwengema04-gif/HotelApplication

### Running an application
cd backend
npm run dev

cd frontend
npm run dev

### API's used
Paystack: used for payments
GOOGLE Client

