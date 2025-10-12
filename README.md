# Tattler: Restaurant Directory API V2.0.0

![Node.js](https://img.shields.io/badge/Node.js-18.x+-green.svg) ![Express.js](https://img.shields.io/badge/Express.js-blue.svg) ![MongoDB](https://img.shields.io/badge/MongoDB-green.svg)

## 📖 Project Description

Tattler is a dynamic and interactive REST API for a restaurant directory. It transforms a static list of restaurants into a full-featured platform where users can search, filter, rate, and manage restaurant listings.

This repository contains the complete backend API, built with a modern stack including **Node.js**, **Express.js**, and **MongoDB**, designed to handle all user interactions and data management with a clean and scalable architecture.

**Current Version: 2.0.0** (Full CRUD functionality, advanced search, sorting, and pagination implemented).

---

## ✨ Key Features

- ✅ **Advanced Search & Filtering:** Get a list of restaurants with powerful filtering, sorting, and pagination capabilities.
- ✅ **Full CRUD Operations:** Create, Read, Update, and Delete restaurant listings.
- ✅ **Add Reviews/Grades:** Add ratings and comments to specific restaurants to keep the directory interactive and up-to-date.

---

## 🛠️ Technologies Used

- **Backend:** Node.js, Express.js
- **Database:** MongoDB with Mongoose ODM
- **Package Manager:** npm
- **API Testing:** Postman

---

## 🚀 Getting Started

To get this project running in a local development environment, follow these steps.

### Prerequisites
*   [Node.js](https://nodejs.org/) (version 18.x or higher)
*   [npm](https://www.npmjs.com/) (installed with Node.js)
*   [MongoDB](https://www.mongodb.com/try/download/community) (a local instance is required)
*   [Postman](https://www.postman.com/downloads/) for API testing.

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
    *   Ensure your MongoDB service is running. The application connects to `mongodb://localhost:27017/tattler_db` by default.
    *   If your database is empty, run the provided import script to populate it with initial data:
    ```bash
    node scripts/import_csv.js
    ```

4.  **Start the Server:**
    ```bash
    npm start
    ```
    Your API is now running and ready to accept requests at `http://localhost:3000`.

---

## 🛰️ API Endpoints

All endpoints are available under the base URL: `/api/restaurants`.

### 1. Get Restaurants (Advanced Search)

Fetches a paginated list of restaurants with support for advanced filtering and sorting.

- **URL:** `/`
- **Method:** `GET`
- **Query Parameters:**
  - **Filtering:** Filter by any field in the model (e.g., `?cuisine=Italian&borough=Manhattan`).
  - **Sorting:** Use the `sort` parameter. Prepend a `-` for descending order (e.g., `?sort=-name`).
  - **Pagination:** Use `page` and `limit` to control the results (e.g., `?page=2&limit=5`).
- **Success Response (`200 OK`):** A JSON object with `count`, `pagination`, and `data` fields.

### 2. Create a New Restaurant

Adds a new restaurant to the directory.

- **URL:** `/`
- **Method:** `POST`
- **Request Body (JSON):**
  ```json
  {
      "name": "My New Cafe",
      "borough": "Queens",
      "cuisine": "Coffee"
  }
    ```
- **Success Response:**
  - **Code:** `201 Created`
  - **Content:** The full restaurant document, updated with the new review.

### 3. Update an Existing Restaurant

Updates a specific restaurant by its unique ID.

- **URL:** `/:id`
- **Method:** `PUT`
- **Request Body (JSON): Include only the fields you want to update.**
  ```json
  {
    "name": "My Updated Cafe Name"
  }
    ```
- **Success Response:**
  - **Code:** `200 OK`
  - **Content:** The updated restaurant document.

### 4. Delete a Restaurant

Deletes a specific restaurant by its unique ID.

- **URL:** `/:id`
- **Method:** `DELETE`
- **Success Response:**
  - **Code:** `200 OK`
  - **Content:** An empty data object confirming deletion.

### 5. Add a Grade/Review

Adds a new grade (review) to a specific restaurant.

- **URL:** `/:id/grades`
- **Method:** `POST`
- **Request Body (JSON):**
  ```json
  {
    "grade": "A",
    "score": 10
  }
    ```
- **Success Response:**
  - **Code:** `201 Created`
  - **Content:** The full restaurant document, updated with the new grade.

---

## 🧪 API Testing

All endpoints have been thoroughly tested using Postman to ensure correct functionality, including successful operations and error handling. Screenshots of these tests for all CRUD and search features can be found in the `/screenshots/` directory of this repository.

---

## 📂 Repository Structure

The project is organized with a clear separation of concerns to maintain a clean and scalable codebase:

```bash
/
├── config/                # Database connection configuration.
│   └── db.js
├── controllers/           # Contains the business logic for each route.
│   └── restaurantController.js
├── data/                  # Raw data files for import and backup.
├── models/                # Mongoose schemas that define the data structure.
│   └── Restaurant.js
├── routes/                # Express route definitions for the API.
│   └── restaurants.js
├── scripts/               # Utility scripts (e.g., data import).
├── screenshots/           # Documentation images, including Postman tests.
├── .gitignore
├── index.js               # Main server entry point.
├── package.json
└── README.md
```