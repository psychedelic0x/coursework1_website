# coursework1_website
=======
# E-Commerce Website 

A secure e-commerce website developed using ReactJS for the frontend, NodeJs for the backend, MongoDB as database, with comprehensive security features.

## Requirements
To run this project, install it locally using npm:

- git clone git@github.com:suhassalian27/E-Commerce-Website-using-ReactJS-NodeJS.git
```
  $ cd E-Commerce-Website-using-ReactJS-NodeJS
```
- To Run Backend
  - open terminal 
```
  $ npm install
  $ npm start
```
- To Run Frontend
  - open new terminal
```
  $ cd frontend
  $ npm install
  $ npm start
```

## Technologies
Project is created with:
* HTML5 and CSS3: Semantic Elements, CSS Grid, Flexbox
* React: Components, Props, Events, Hooks, Router, Axios, React-Bootstrap
* Redux: Store, Reducers, Actions
* Node & Express: Web API, Body Parser, File Upload, JWT
* MongoDB: Mongoose
* Security: bcryptjs, CORS, Rate Limiting, Input Validation
* Development: ESLint, Babel, Git, Github

## Security Features
* **Password Hashing**: All passwords are securely hashed using bcryptjs with salt rounds
* **JWT Authentication**: Secure token-based authentication with expiration
* **Input Validation**: Server-side validation for all user inputs
* **Rate Limiting**: Protection against brute force attacks
* **CORS Protection**: Cross-origin resource sharing protection
* **Admin Authorization**: Role-based access control for admin functions
* **Error Handling**: Comprehensive error handling and logging

## Features
List of features ready and TODOs for future development
* User Login, Signup, User Authentication with secure password hashing
* Admin Login with role-based access control
* Add, Edit, Remove Products (Only Admin with proper authorization)
* Add to Cart with persistent storage
* Secure API endpoints with authentication middleware
* Input validation and sanitization

To-do list:
* Sorting
* Search
* MySQL database migration (currently using MongoDB)
* Additional security features (2FA, email verification)


## Security Improvements Made
1. **Password Security**: Implemented bcryptjs for password hashing
2. **Input Validation**: Added comprehensive server-side validation
3. **Authentication Middleware**: Proper JWT token verification
4. **Rate Limiting**: Protection against brute force attacks
5. **CORS Protection**: Secure cross-origin requests
6. **Error Handling**: Improved error handling and logging

>>>>>>> 4a5a7f1 (Initial upload of E-Commerce website project for coursework1_website)
