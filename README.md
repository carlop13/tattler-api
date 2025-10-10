# Tattler: Restaurant Directory API V1.1.0

![Node.js](https://img.shields.io/badge/Node.js-18.x+-green.svg) ![Express.js](https://img.shields.io/badge/Express.js-blue.svg) ![MongoDB](https://img.shields.io/badge/MongoDB-green.svg)

## 📖 Project Description

Tattler is an application designed to offer users a personalized and up-to-date experience when searching for restaurants. The goal is to transform a static directory into a dynamic platform where users can interact, add comments, rate establishments, and register new places.

This repository contains the backend REST API, built with **Node.js**, **Express.js**, and **MongoDB**, to handle all user interactions and data management.

**Current Version: 1.1.0** (Core API endpoints for searching, filtering, and reviewing restaurants implemented).

---

## ✨ Key Features

- ✅ **Browse and Search:** Get a list of all restaurants or filter them by criteria.
- ✅ **Add Reviews:** Add comments and ratings to specific restaurants.
- ⚪ **Register New Restaurants:** (Planned for a future sprint).

---

## 🛠️ Technologies Used

- **Backend:** Node.js, Express.js
- **Database:** MongoDB with Mongoose ODM
- **Package Manager:** npm
- **API Testing:** Postman / Insomnia

---

## 🚀 Getting Started

To get this project running in a local development environment, follow these steps.

### Prerequisites
*   [Node.js](https://nodejs.org/) (version 18.x or higher)
*   [npm](https://www.npmjs.com/) (installed with Node.js)
*   [MongoDB](https://www.mongodb.com/try/download/community) (local instance or cloud)
*   [Postman](https://www.postman.com/downloads/) or a similar API client.

### Installation and Setup

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/carlop13/tattler-api.git
    cd tattler-api
    ```

2.  **Install project dependencies:**
    ```bash
    npm install
    ```

3.  **Set up the Database:**
    *   Make sure your MongoDB service is running. The application will connect to `mongodb://localhost:27017/tattler_db`.
    *   If your database is empty, run the import script to populate it with initial data:
    ```bash
    node scripts/import_csv.js
    ```

4.  **Start the Server:**
    ```bash
    npm start
    ```
    Your API is now running at `http://localhost:3000`.

---

## 🛰️ API Endpoints

The following endpoints are available.

### 1. Get Restaurants

Fetches a list of restaurants. Can be filtered using query parameters.

- **URL:** `/api/restaurants`
- **Method:** `GET`
- **Query Parameters (Optional):**
  - `cuisine`: Filters restaurants by cuisine type (e.g., `?cuisine=Italian`).
  - `borough`: Filters restaurants by borough (e.g., `?borough=Manhattan`).
- **Success Response:**
  - **Code:** `200 OK`
  - **Content:**
    ```json
    {
      "success": true,
      "count": 5,
      "data": [
        {
          "_id": "654a8b...",
          "name": "Vella",
          "borough": "Manhattan",
          "cuisine": "Italian",
          "reviews": []
        },
        // ... more restaurants
      ]
    }
    ```

### 2. Add a Review to a Restaurant

Adds a new comment and rating to a specific restaurant.

- **URL:** `/api/restaurants/:id/reviews`
- **Method:** `POST`
- **URL Parameters:**
  - `id` (required): The unique ID of the restaurant you want to review.
- **Request Body (JSON):**
    ```json
    {
        "user": "Carlos L.",
        "rating": 5,
        "comment": "¡Excelente servicio y comida deliciosa!"
    }
    ```
- **Success Response:**
  - **Code:** `201 Created`
  - **Content:** The full restaurant document, updated with the new review.

---

## 🧪 API Testing

All endpoints have been tested using Postman to ensure their correct functionality. Screenshots of these tests, including successful responses and request configurations, can be found in the `/screenshots/postman_tests/` directory of this repository.

---

## 📂 Repository Structure

The project is organized with a clear separation of concerns to maintain a clean and scalable codebase:

```bash
/
├── config/ # Database connection configuration.
│ └── db.js
├── controllers/ # Contains the business logic for each route.
│ └── restaurantController.js
├── data/ # Raw data files for import and backup.
├── models/ # Mongoose schemas that define the data structure.
│ └── Restaurant.js
├── routes/ # Express route definitions for the API.
│ └── restaurants.js
├── scripts/ # Utility scripts (e.g., data import).
├── screenshots/ # Documentation images, including Postman tests.
├── .gitignore
├── index.js # Main server entry point.
├── package.json
└── README.md
```