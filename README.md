# coursework1_website
=======
# E-Commerce Website using MERN Stack

A secure e-commerce website developed using ReactJS for the frontend, NodeJs for the backend, MongoDB as database, with comprehensive security features.

## Table of contents
* [Prerequisites](#prerequisites)
* [Requirements](#requirements)
* [Technologies](#technologies)
* [Security Features](#security-features)
* [Features](#features)
* [Screenshots](#screenshots)
* [Contact](#contact)

## Prerequisites
- Text Editor ([VS Code](https://code.visualstudio.com/download) , [Atom](https://atom.io/), [Brackets](http://brackets.io/), etc.)
- Node.js and npm - [install here](https://www.npmjs.com/get-npm)
- MongoDB - [install here](https://docs.mongodb.com/manual/installation/)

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

## Screenshots

### Home Page
This is the home page of e-commerce. It shows a list of products. It also uses React-Bootstrap Corousel for corousel.

![Main](Screenshots/main.png)

________________________________________________________

### Product Details Page
When the user clicks on a product it takes you to the product details page.

![Product Details](Screenshots/product-details.png)
________________________________________________________

### Cart
Shopping Cart is the heart of any e-commerce website. I have created a user-friendly shopping cart using React and Redux.

![Cart](Screenshots/cart.png)
________________________________________________________

### Register
I have created forms for getting user info and save them in the database with secure password hashing.

![Register](Screenshots/register.png)
________________________________________________________

### Sign-In
Sign in page for user to sign in with secure authentication.

![SignIn](Screenshots/signin.png)
________________________________________________________

## Ordering Products

Sign in page for user to sign in.

### Shipping Screen
![Shipping](Screenshots/shipping.png)
________________________________________________________
### Payment Screen
![Payment](Screenshots/payment.png)
________________________________________________________
### Place Order Screen
![Place Order](Screenshots/placeorder.png)
________________________________________________________

### Admin 
Admin should be able to define products and update the count in stock whenever they like. This page is about managing ECommerce products with proper authorization.

## View Products (admin)

![Admin View Products](Screenshots/admin-products.png)
________________________________________________________

### Add Products (admin)

![Admin Add products](Screenshots/add-product.png)
________________________________________________________

## Security Improvements Made
1. **Password Security**: Implemented bcryptjs for password hashing
2. **Input Validation**: Added comprehensive server-side validation
3. **Authentication Middleware**: Proper JWT token verification
4. **Rate Limiting**: Protection against brute force attacks
5. **CORS Protection**: Secure cross-origin requests
6. **Error Handling**: Improved error handling and logging

>>>>>>> 4a5a7f1 (Initial upload of E-Commerce website project for coursework1_website)
