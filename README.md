# Simple Inventory Management System

A backend-only Inventory Management System built using Node.js and Express.js with in-memory array storage.

### Login User

![Login User](./screenshots/login.png)

### Inventory get

![Get Inventory](./screenshots/inventory.png)

This project demonstrates:

* RESTful CRUD Operations
* User Authentication
* Input Validation
* Route Management
* Modular Folder Structure
* Error Handling
* Express Middleware Usage

---

## Tech Stack

* Node.js
* Express.js
* JavaScript
* Postman (API Testing)

---

## Project Structure

```text
simpleInventoryManagementSystem/
│
├── controllers/
│   └── inventory.controller.js
│
├── models/
│   ├── inventory.model.js
│   └── auth.model.js
│
├── routes/
│   ├── inventory.route.js
│   └── auth.route.js
│
├── security/
│   └── authentication.security.js
│
├── server.js
├── package.json
└── README.md
```

---

## Features

### Inventory Management

* Create Inventory Item
* Get All Inventory Items
* Update Inventory Item
* Delete Inventory Item

### User Authentication

* User Registration
* User Login
* OTP Generation
* Credential Validation

---

Server runs on:

```text
http://localhost:3000
```

---

# API Endpoints

## Authentication APIs

### Register User

```http
POST /api/user/register
```

Request Body:

```json
{
  "username": "Abinaya",
  "email": "abinaya@gmail.com",
  "password": "123456"
}
```

Success Response:

```json
{
  "message": "User account has been created"
}
```

---

### Login User

```http
POST /api/user/login
```

Headers:

```text
pin : generated_otp
```

Request Body:

```json
{
  "email": "abinaya@gmail.com",
  "password": "123456"
}
```

Success Response:

```json
{
  "message": "Login successful"
}
```

---

### Get Users

```http
GET /api/user
```

---

## Inventory APIs

### Create Inventory

```http
POST /api/inventory/create
```

Request Body:

```json
{
  "product": "Laptop",
  "quantity": 5,
  "price": 50000,
  "category": "Electronics"
}
```

Success Response:

```json
{
  "message": "New product was created"
}
```

---

### Get All Inventories

```http
GET /api/inventory
```

---

### Update Inventory

```http
PUT /api/inventory/:id
```

Request Body:

```json
{
  "product": "Laptop Pro",
  "quantity": 10,
  "price": 60000,
  "category": "Electronics"
}
```

Success Response:

```json
{
  "message": "Inventory was updated"
}
```

---

### Delete Inventory

```http
DELETE /api/inventory/:id
```

Success Response:

```json
{
  "message": "Inventory deleted"
}
```

---

## Validation

The application validates:

* Username is required
* Email is required
* Password is required
* Product name is required
* Quantity is required
* Price is required
* Category is required

---

## Testing

All APIs were tested using Postman.

Tested Operations:

* User Registration
* User Login
* Inventory Creation
* Inventory Retrieval
* Inventory Update
* Inventory Deletion

---

## Author

**Abinaya T**

Backend Development Project using Node.js and Express.js.
