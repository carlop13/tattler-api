# Tattler: Restaurant Directory API V1.0.0

![Node.js](https://img.shields.io/badge/Node.js-18.x+-green.svg)
![MongoDB](https://img.shields.io/badge/MongoDB-blue.svg)
![License](https://img.shields.io/badge/License-MIT-yellow.svg)

## 📖 Project Description

Tattler is an application designed to offer users a personalized and up-to-date experience when searching for restaurants. The goal is to transform a static directory into a dynamic platform where users can interact, add comments, rate establishments, and register new places.

This repository contains the backend API, which uses a non-relational database (**MongoDB**) to flexibly manage information and a REST API developed with **Express.js** to handle user interactions.

**Current Version: 1.0.0** (Initial project setup, database configuration, and data import script).

---

## ✨ Key Features (Planned)
- 🍽️ Browse and search for restaurants.
- ✍️ Add comments and reviews for establishments.
- ⭐ Rate restaurants.
- 🆕 Register new restaurants.

---

## 🛠️ Technologies Used
- **Backend:** Node.js, Express.js
- **Database:** MongoDB
- **Package Manager:** npm
- **Data Handling:** Custom Node.js script for CSV to MongoDB import.

---

## 🚀 Getting Started

To get this project running in a local development environment, follow these steps.

### Prerequisites
*   [Node.js](https://nodejs.org/) (version 18.x or higher)
*   [npm](https://www.npmjs.com/) (usually installed with Node.js)
*   [MongoDB](https://www.mongodb.com/try/download/community) (you can install it locally or use a cloud instance on MongoDB Atlas)

### Installation and Setup

1.  **Clone the repository:**
    Open your terminal and run the following command.
    ```bash
    git clone https://github.com/carlop13/tattler-api.git
    cd tattler-api
    ```

2.  **Install project dependencies:**
    This will install the necessary packages defined in `package.json`.
    ```bash
    npm install
    ```
    *(Note: Although Express.js is not fully implemented yet, this step is included as good practice and will be necessary for future sprints).*

3.  **Configure the Database:**
    Make sure your MongoDB service is running. The import script will connect to the default local instance (`mongodb://localhost:2.017`).

4.  **Import initial data:**
    The repository includes a script to populate the database from a CSV file. To run it, use the following command:
    ```bash
    node scripts/import_csv.js
    ```
    This will read the `data/restaurants.csv` file and load its contents into the `restaurants` collection within the `tattler_db` database. You should see a confirmation message in your terminal.

---

## 🏃 Usage

Once the API development begins (Sprint 2), you can start the server with:

```bash
npm start
```
---

## 📂 Repository Structure
The project is organized as follows to maintain a clean and scalable codebase:

```bash
/
├── data/                  # Contains all raw data files.
│   ├── restaurants.csv    # CSV file with initial data for import.
│   └── tattler_db_backup/ # Backup of the MongoDB collection in JSON format.
│       └── restaurants.json
├── scripts/               # Houses automation and utility scripts.
│   └── import_csv.js      # Node.js script to import data into MongoDB.
├── screenshots/           # Contains images for documentation.
│   ├── db_structure.png
│   └── collection_example.png
├── .gitignore             # Specifies files and folders to be ignored by Git.
└── README.md              # This documentation file.
```