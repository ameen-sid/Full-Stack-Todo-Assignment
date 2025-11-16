# Full-Stack Todo List Application

## 1. Project Description

This project's a complete full-stack todo app made for the **IntelliSQR** interview. The frontend runs on React with TypeScript, while the backend uses Node.js and Express also with TypeScript. All features were implemented, like login via JWT tokens instead of basic authentication. Users can create, edit, delete tasks without issues. Errors get tracked properly using dedicated logging in separate MongoDB collection rather than ignored. Every requirement from the task list was covered.

**Problem:**
"Usually modern users delay doing stuff because they don't have the simple way to manage their tasks each day.

**Solution:**
To tackle this, we are making a complete full-stack TODO webapp so people can safely add, edit, or sort their tasks. 

---

## 2. Features

**Features:**
* **User Management:** JWT authentication flow (Signup, Sign-in, Logout).
* **Password Reset:** Complete "Forgot Password" and "Reset Password" flow with email token verification.
* **Todo Management:** CRUD (Create, List, Update, Delete) functionality for todos.
* **Task Status:** Users can mark todos as "completed" or "not completed."
* **Backend Error Logging:** All backend errors are automatically caught and logged to a dedicated MongoDB collection for debugging.
* **Protected Routes:** Frontend routes are protected, separating public pages (Login, Signup, ForgetPassword, ResetPassword) from private pages (the Todo List).

---

## 3. Tech Stack

### Backend
* **Runtime:** Node.js
* **Language:** TypeScript
* **Framework:** Express.js
* **Database:** MongoDB (using Mongoose and a free MongoDB Atlas instance)
* **Authentication:** JSON Web Tokens (JWT)
* **Password Hashing:** bcrypt.js
* **Validation:** Zod

### Frontend
* **Library:** React
* **Language:** TypeScript
* **Bundler:** Vite
* **Styling:** Tailwind CSS
* **Routing:** React Router
* **Global State:** Zustand
* **Data Fetching:** React Query
* **Form Handling:** React Hook Form
* **Form Validation:** Zod

---

## 4. Getting Started (How to Run)

This project is a monorepo containing two separate projects: `todo-backend` and `todo-frontend`. Both must be running simultaneously.

### Prerequisites

* Node.js (v18 or newer)
* Git
* A MongoDB Atlas account (or a local MongoDB instance)

### Backend Setup (`/todo-backend`)

1.  **Navigate to the backend folder:**
    ```bash
    cd todo-backend
    ```
2.  **Install dependencies:**
    ```bash
    npm install
    ```
3.  **Create your environment file:**
    Create a file named `.env` in the `todo-backend` root folder and add the following variables:
    ```.env
    # Your MongoDB connection string
    MONGO_URI=mongodb+srv://...

    # Frontend Url
    FRONTEND_URL=http://localhost:5173
    
    # A long, random string for signing JWTs
    ACCESS_TOKEN_SECRET=your_jwt_secret_here
    ACCESS_TOKEN_EXPIRY=30d
    
    # Your frontend's URL
    CORS_ORIGIN=http://localhost:5173

    # Nodemailer
    # Your mail host
    MAIL_HOST=...
    # Your mail user
    MAIL_USER=...
    # Your email pass
    MAIL_PASS=...
    
    # Set to 'development'
    NODE_ENV=development

    # Default port of the application
    PORT=8000
    ```

4.  **Run the server:**
    ```bash
    npm run dev
    ```
    The server will be running on `http://localhost:8000`.

### Frontend Setup (`/todo-frontend`)

1.  **In a new terminal**, navigate to the frontend folder:
    ```bash
    cd todo-frontend
    ```
2.  **Install dependencies:**
    ```bash
    npm install
    ```
3.  **Run the app:**
    ```bash
    npm run dev
    ```
    The app will open on `http://localhost:5173` and is already configured to connect to your backend at `http://localhost:8000`.

---

## 5. Assumptions & Design Decisions

* **UI/UX:** "I chose a modern 'glassmorphism' dark mode for the UI. Since 'a good UI is a bonus,' I wanted to show proficiency with modern styling (backdrop-blur, transparency) and a strong, consistent color palette."
* **State Management (Zustand vs. React Query):** "I deliberately used **Zustand** *only* for global client state. For all server-side data, I used **React Query**. This avoids cluttering global state with server data and provides powerful features like caching, auto-refetching, and mutation handling, which simplifies the code for creating, updating, and deleting todos."
* **Form Validation (Zod):** "I used Zod for end-to-end validation. The *same* schema used for my React Hook Form on the frontend can be used on the backend. This creates a single source of truth for data shapes and ensures consistency."
* **Error Logging:** "To meet the error logging requirement, I created a dedicated `ErrorLog` model in MongoDB and a global error-handling middleware. Any error thrown by a controller is automatically caught and logged to the database *before* a clean error message is sent to the user."
* **Secure Token-Based Password Reset:** "For the **Forgot Password** feature, I implemented a secure, one-time-use token verification system. When a reset is requested, the backend generates a unique, cryptographically random token, hashes it, and stores only the hash in the user's document with a *10-minute* expiry. The user is **emailed** the original, unhashed token. When they submit their new password, the backend hashes the token from the URL and searches for a matching, unexpired hash in the database. This hash-comparison method is crucial for security: it ensures that even if the database were compromised, the stolen token hashes could not be used to reset user passwords. I also ensured the *forgot password* endpoint always returns a 200 OK response, regardless of whether the email exists, to prevent email enumeration attacks."