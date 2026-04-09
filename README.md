# 👤 Assignment

A clean and responsive **Login / Sign Up + User Profile** web app built with React.js, React Router DOM, and Tailwind CSS.


---

## 🌐 Live Demo

👉 **[https://assignment-01-ashen.vercel.app/](https://assignment-01-ashen.vercel.app/)**

---

## 🚀 Getting Started

### Prerequisites

- Node.js v18 or higher
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://your-github-link.git
cd Assignment

# Install dependencies
npm install

# Start the development server
npm run dev
```

The app will be available at `http://localhost:5173`

### Build for Production

```bash
npm run build
npm run preview
```

---

## 🛠️ Tech Stack

| Technology | Purpose |
|------------|---------|
| **React.js** | UI framework |
| **JavaScript (ES6+)** | Core language |
| **Tailwind CSS** | Utility-first styling |
| **React Router DOM** | Client-side routing & navigation |
| **Vite** | Build tool & dev server |

---

## 📁 Project Structure

```
Project-Assign/
├── public/
└── src/
    ├── assets/
    │   └── Profile.png            # Default profile image
    ├── Component/
    │   ├── AccountSetting.jsx     # Account settings page
    │   ├── CreateAccount.jsx      # Sign up / register page
    │   ├── Signin.jsx             # Login page
    │   └── Welcome.jsx            # Welcome / user profile page
    ├── App.css
    ├── App.jsx                    # Root component & routes
    ├── index.css
    └── main.jsx
```

---

## ✨ Features

### 🔐 Authentication Pages
- **Sign In** — Email & password fields with form validation
- **Create Account** — Register with name, email, and password
- Toggle between Sign In and Create Account via React Router navigation

### 👤 Welcome / User Profile
- Displays user information after login
- Clean profile card with profile image
- Navigation to Account Settings

### ⚙️ Account Settings
- Update user profile details
- Clean settings layout

### 📱 Responsive Design
- Fully responsive across mobile, tablet, and desktop
- Tailwind CSS utility classes for adaptive layouts

---

## 🔄 Routing Structure

| Route | Component | Description |
|-------|-----------|-------------|
| `/` | `Signin.jsx` | Default login page |
| `/create-account` | `CreateAccount.jsx` | Registration page |
| `/welcome` | `Welcome.jsx` | Welcome / profile page |
| `/account-settings` | `AccountSetting.jsx` | Account settings page |

---

## 📝 Assumptions Made

- Authentication is simulated on the frontend — no real backend or API
- User data is passed via React Router state or component state
- No persistent storage used between sessions

---

## 🤝 Author

**Ashmeer Raza**
