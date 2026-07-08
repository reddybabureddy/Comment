# Comment Management System

An elegant, full-stack **Comment Management Application** built with **Node.js**, **Express 5**, **MongoDB**, and **EJS** templating. This web application allows users to create, view, edit, delete, and like comments with a responsive and clean user interface.

---

## 🚀 Features

- **Dashboard**: A clean landing page (`/`) that introduces the platform and navigates to the comment board.
- **Full CRUD Operations**:
  - **Create**: Add new comments with a custom username and comment text.
  - **Read**: Browse all comments on the main feed or view individual comment details.
  - **Update**: Edit existing comments seamlessly with pre-populated form fields (`PATCH`).
  - **Delete**: Remove comments from the database (`DELETE`).
- **Interactive Like System**: Show appreciation for comments with an instant like counter.
- **Server-Side Rendering (SSR)**: Fast and dynamic rendering using EJS templates.
- **RESTful Routing**: Structured endpoints leveraging HTTP verbs (`GET`, `POST`, `PATCH`, `DELETE`) with `method-override`.

---

## 🛠️ Tech Stack

| Technology | Role | Description |
| :--- | :--- | :--- |
| **Node.js** | Runtime | Fast, scalable server-side JavaScript runtime |
| **Express.js (v5)** | Web Framework | Minimalist web framework for routing and middleware |
| **MongoDB & Mongoose (v9)** | Database & ODM | NoSQL database with schema-based modeling |
| **EJS** | View Engine | Embedded JavaScript templating for dynamic HTML generation |
| **CSS3** | Styling | Custom, modern vanilla CSS (`public/css/style.css`) |
| **Method Override** | Middleware | Allows use of `PUT`/`PATCH`/`DELETE` in HTML forms |

---

## 📂 Project Structure

```text
express/
├── models/
│   └── Comments.js       # Mongoose schema and model for comments
├── public/
│   └── css/
│       └── style.css     # Stylesheet for EJS views
├── view/
│   ├── dash.ejs          # Landing dashboard page
│   ├── index.ejs         # Feed showing all comments
│   ├── new.ejs           # Form to create a new comment
│   ├── show.ejs          # Single comment detail view
│   └── edit.ejs          # Form to edit an existing comment
├── server.js             # Application entry point & route controllers
├── package.json          # Project metadata & dependencies
└── README.md             # Project documentation
```

---

## ⚡ Getting Started

### Prerequisites

Ensure you have the following installed on your local machine:
- **Node.js** (v18 or higher recommended)
- **MongoDB** (Running locally on default port `27017` or via MongoDB Atlas)

### 1. Clone the Repository

```bash
git clone https://github.com/surendramahla/Comment-Management.git
cd Comment-Management
```

### 2. Install Dependencies

Install the required Node packages:

```bash
npm install
```

### 3. Database Configuration

By default, the server connects to a local MongoDB instance at `mongodb://localhost:27017/commentlpu`. Ensure your local MongoDB service is running:

```bash
# On Windows (if installed as a service)
net start MongoDB

# Or run mongod directly
mongod
```

### 4. Run the Application

Start the Express server:

```bash
node server.js
```

Or if you have `nodemon` installed for development auto-reloading:

```bash
npx nodemon server.js
```

The application will start running on port **4500**. Open your browser and navigate to:
👉 **[http://localhost:4500](http://localhost:4500)**

---

## 📡 API Endpoints & Routes

| HTTP Method | Route | Description |
| :--- | :--- | :--- |
| `GET` | `/` | Root dashboard landing page |
| `GET` | `/comments` | Display list of all comments |
| `GET` | `/comments/new` | Display form to create a new comment |
| `POST` | `/comments/new` | Create and save a new comment to MongoDB |
| `GET` | `/comments/:id` | Show detailed view of a specific comment |
| `GET` | `/comments/:id/edit` | Display form to edit a specific comment |
| `PATCH` | `/comments/:id` | Update comment author or text |
| `DELETE` | `/comments/:id` | Delete a specific comment |
| `POST` | `/comments/:id/like` | Increment like count for a specific comment |

---

## ✍️ Author

**Surendra Mahla**
- GitHub: [@surendramahla](https://github.com/surendramahla)

---

## 📄 License

This project is licensed under the **ISC License**.
