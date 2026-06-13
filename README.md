# Shopathon

Shopathon is a full-stack e-commerce application designed to provide a seamless online shopping experience. The platform consists of a React-based frontend and a Spring Boot backend, offering features such as product browsing, user authentication, shopping cart management, order processing, reviews, ratings, and online payments.

---

## Architecture

The application is composed of two primary components along with a MySQL database.

### Frontend (React)

Provides a modern and responsive user interface for customers and administrators.

### Backend (Spring Boot)

Handles business logic, authentication, product management, order processing, payments, and database operations.

### MySQL Database

Stores application data including users, products, orders, carts, reviews, and payment information.

---

## System Flow

1. Users access the React frontend.
2. The frontend communicates with the Spring Boot backend through REST APIs.
3. Users can register, log in, browse products, add items to the cart, and place orders.
4. The backend validates requests and interacts with the MySQL database.
5. Payment requests are processed through Razorpay integration.
6. Orders, reviews, ratings, and user activities are persisted in the database.

---

## Modules Breakdown

### 1. Frontend (React)

**Framework:** React 18

**Responsibilities:**

* User authentication and registration
* Product catalog browsing
* Product search and filtering
* Shopping cart management
* Order placement and tracking
* Admin dashboard
* Responsive UI for desktop and mobile devices

---

### 2. Backend (Spring Boot)

**Framework:** Spring Boot 3

**Port:** 5454

**Responsibilities:**

* Authentication and authorization using JWT
* Product management
* Category management
* Cart management
* Order processing
* Review and rating management
* Payment integration using Razorpay
* Admin operations
* Database interaction using Spring Data JPA

---

### 3. Database (MySQL)

**Responsibilities:**

* Store user information
* Store products and categories
* Store cart data
* Store orders and payment details
* Store reviews and ratings

---

## Available API Modules

### Authentication APIs

* User Registration
* User Login
* JWT Token Generation

### Product APIs

* Get Products
* Get Product Details
* Product Search
* Product Filtering

### Cart APIs

* Add Item to Cart
* Update Cart Item
* Remove Cart Item
* View Cart

### Order APIs

* Create Order
* View Orders
* Update Order Status
* Cancel Order

### Review & Rating APIs

* Add Review
* Add Rating
* View Product Reviews

### Admin APIs

* Manage Products
* Manage Orders
* Manage Users

### Payment APIs

* Razorpay Payment Integration
* Payment Verification

---

## Technologies Used

### Frontend

* React 18
* Redux
* React Router
* Axios
* Material UI (MUI)
* Tailwind CSS

### Backend

* Java 17
* Spring Boot
* Spring Security
* Spring Data JPA
* JWT Authentication
* Maven

### Database

* MySQL

### Payment Gateway

* Razorpay

### Development & Deployment

* Git
* Maven
* npm

---

## Project Structure

```
Shopathon
│
├── react/
│   ├── src/
│   ├── public/
│   └── package.json
│
├── ecommerce-server/
│   ├── src/main/java
│   ├── src/main/resources
│   ├── pom.xml
│   └── mvnw
│
└── README.md
```

---

## Prerequisites

Before running the project, ensure you have:

* Java 17+
* Maven
* Node.js 18+
* npm
* MySQL Server

---

## Getting Started

### Clone the Repository

```bash
git clone https://github.com/alevvio/Shopathon.git

cd Shopathon
```

---

## Backend Setup

Navigate to the backend directory:

```bash
cd ecommerce-server
```

Configure the database settings in:

```properties
src/main/resources/application.properties
```

Example:

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/ecommerce
spring.datasource.username=root
spring.datasource.password=root
```

Run the backend:

```bash
./mvnw spring-boot:run
```

Backend will start on:

```text
http://localhost:5454
```

Swagger Documentation:

```text
http://localhost:5454/swagger-ui/index.html
```

---

## Frontend Setup

Navigate to the frontend directory:

```bash
cd react
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm start
```

Frontend will be available at:

```text
http://localhost:3000
```

---

## Key Features

### Customer Features

* User Registration & Login
* JWT Authentication
* Browse Products
* Product Categories
* Product Search & Filters
* Product Ratings & Reviews
* Shopping Cart
* Order Placement
* Order History
* Secure Payments

### Admin Features

* Product Management
* Order Management
* User Management
* Inventory Updates

---

## Sample API Usage

### Get Products

```bash
GET /products
```

### Register User

```bash
POST /auth/signup
```

### Login User

```bash
POST /auth/signin
```

### Add Item to Cart

```bash
POST /cart/add
```

### Create Order

```bash
POST /orders
```

---

## Database Entities

The application manages the following core entities:

* User
* Product
* Category
* Cart
* CartItem
* Order
* OrderItem
* Review
* Rating
* PaymentDetails
* Address

---

## Security

The application uses:

* Spring Security
* JWT-based Authentication
* Role-Based Authorization
* Protected Admin Endpoints

---

## Future Enhancements

* Docker Support
* Kubernetes Deployment
* Microservices Architecture
* Recommendation Engine
* Inventory Tracking
* Email Notifications
* Real-Time Order Tracking

---

## License

This project is intended for educational and portfolio purposes.

---

## Author

**Anupam Suman**

Full Stack Developer

Technologies:

* Java
* Spring Boot
* React
* MySQL
* REST APIs
* JWT Authentication
* Razorpay Integration
