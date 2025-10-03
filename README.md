<div align="center">

# 🌍 Atlas Social

<img src="https://readme-typing-svg.herokuapp.com?font=Fira+Code&weight=600&size=28&pause=1000&color=6366F1&center=true&vCenter=true&random=false&width=600&lines=Welcome+to+Atlas+Social!;Connect+%7C+Share+%7C+Explore;Modern+Social+Media+Platform;Built+with+React+%26+Tailwind" alt="Typing SVG" />

[![Netlify Status](https://api.netlify.com/api/v1/badges/your-badge-id/deploy-status)](https://atlas-social07.netlify.app/)
[![React](https://img.shields.io/badge/React-18.x-61DAFB?style=for-the-badge&logo=react&logoColor=white)](https://reactjs.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![Vite](https://img.shields.io/badge/Vite-5.x-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)
[![License](https://img.shields.io/badge/License-MIT-blue.svg?style=for-the-badge)](LICENSE)

### 🌐 [Live Demo](https://atlas-social07.netlify.app/) | 📂 [Repository](https://github.com/ADRIANO125/Atlas-Social)

<img src="https://user-images.githubusercontent.com/74038190/212284100-561aa473-3905-4a80-b561-0d28506553ee.gif" width="700">

</div>

---

## 🎯 About The Project

**Atlas Social** is a modern, feature-rich social media platform that brings people together from around the world. Built with cutting-edge technologies, it offers a seamless and intuitive user experience for connecting, sharing, and exploring content.

<div align="center">
<img src="https://user-images.githubusercontent.com/74038190/212749447-bfb7e725-6987-49d9-ae85-2015e3e7cc41.gif" width="600">
</div>

---

## ✨ Key Features

<div align="center">

| Feature | Description |
|---------|-------------|
| 👥 **Social Networking** | Connect with friends and make new connections |
| 📱 **Fully Responsive** | Perfect experience on desktop, tablet, and mobile |
| 💬 **Real-time Chat** | Instant messaging with friends and followers |
| 📸 **Media Sharing** | Share photos, videos, and stories |
| 👍 **Engagement** | Like, comment, and share posts |
| 🔔 **Notifications** | Stay updated with real-time notifications |
| 🎨 **Modern UI/UX** | Beautiful interface with smooth animations |
| 🔒 **Privacy Controls** | Manage who sees your content |
| 🌙 **Dark Mode** | Eye-friendly dark theme support |
| ⚡ **Lightning Fast** | Optimized performance with Vite |

</div>

<div align="center">
<img src="https://user-images.githubusercontent.com/74038190/212257467-871d32b7-e401-42e8-a166-fcfd7baa4c6b.gif" width="100">
</div>

---

## 🛠️ Built With

<div align="center">

<img src="https://skillicons.dev/icons?i=react,vite,tailwind,javascript,html,css,firebase,netlify,git,github" alt="Tech Stack" />

</div>

### Core Technologies

- **[React](https://reactjs.org/)** - Modern UI Library
- **[Vite](https://vitejs.dev/)** - Next Generation Frontend Tooling
- **[Tailwind CSS](https://tailwindcss.com/)** - Utility-First CSS Framework
- **[React Router](https://reactrouter.com/)** - Client-side Routing
- **[Firebase](https://firebase.google.com/)** - Backend & Authentication (optional)
- **[Netlify](https://www.netlify.com/)** - Deployment & Hosting

<div align="center">
<img src="https://user-images.githubusercontent.com/74038190/212257460-738ff738-247f-4445-a718-cdd0ca76e2db.gif" width="100">
</div>

---

## 🚀 Getting Started

### Prerequisites

Make sure you have the following installed:
- [Node.js](https://nodejs.org/) (v16 or higher)
- [npm](https://www.npmjs.com/) or [yarn](https://yarnpkg.com/)
- [Git](https://git-scm.com/)

### 📦 Installation

```bash
# Clone the repository
git clone https://github.com/ADRIANO125/Atlas-Social.git

# Navigate to project directory
cd Atlas-Social

# Install dependencies
npm install
# or
yarn install
```

### 🔧 Development

```bash
# Start development server
npm run dev
# or
yarn dev

# Open your browser and visit
# http://localhost:5173
```

### 🏗️ Build for Production

```bash
# Create production build
npm run build
# or
yarn build

# Preview production build
npm run preview
# or
yarn preview
```

<div align="center">
<img src="https://user-images.githubusercontent.com/74038190/212257465-7ce8d493-cac5-494e-982a-5a9deb852c4b.gif" width="100">
</div>

---

## 📁 Project Structure

```
Atlas-Social/
├── 📂 public/                  # Static assets
│   ├── favicon.ico
│   └── images/
├── 📂 src/
│   ├── 📂 components/          # Reusable components
│   │   ├── Header/
│   │   ├── Post/
│   │   ├── Profile/
│   │   └── Sidebar/
│   ├── 📂 pages/               # Page components
│   │   ├── Home.jsx
│   │   ├── Profile.jsx
│   │   ├── Messages.jsx
│   │   └── Settings.jsx
│   ├── 📂 context/             # React Context
│   ├── 📂 hooks/               # Custom hooks
│   ├── 📂 utils/               # Utility functions
│   ├── 📂 assets/              # Images, icons
│   ├── 📂 styles/              # Global styles
│   ├── 📄 App.jsx              # Main App component
│   └── 📄 main.jsx             # Entry point
├── 📄 index.html               # HTML template
├── 📄 package.json             # Dependencies
├── 📄 vite.config.js           # Vite configuration
├── 📄 tailwind.config.js       # Tailwind configuration
├── 📄 postcss.config.js        # PostCSS configuration
└── 📄 README.md                # You are here!
```

<div align="center">
<img src="https://user-images.githubusercontent.com/74038190/212257454-16e3712e-945a-4ca2-b238-408ad0bf87e6.gif" width="100">
</div>

---

## 🎨 Tailwind CSS Configuration

### Setup

```bash
# Install Tailwind CSS
npm install -D tailwindcss postcss autoprefixer

# Initialize Tailwind
npx tailwindcss init -p
```

### Configuration

**tailwind.config.js:**
```javascript
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'atlas-blue': '#6366F1',
        'atlas-purple': '#8B5CF6',
        'atlas-dark': '#1F2937',
        'atlas-light': '#F9FAFB',
      },
      fontFamily: {
        'sans': ['Inter', 'sans-serif'],
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-in-out',
        'slide-up': 'slideUp 0.5s ease-out',
        'bounce-slow': 'bounce 3s infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}
```

**src/index.css:**
```css
@tailwind base;
@tailwind components;
@tailwind utilities;

@layer base {
  body {
    @apply bg-atlas-light dark:bg-atlas-dark text-gray-900 dark:text-white;
  }
}

@layer components {
  .btn-primary {
    @apply bg-atlas-blue hover:bg-blue-600 text-white font-semibold py-2 px-4 rounded-lg transition-all duration-300 hover:scale-105;
  }
  
  .card {
    @apply bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 transition-all duration-300 hover:shadow-xl;
  }
}
```

<div align="center">
<img src="https://user-images.githubusercontent.com/74038190/212257468-1e9a91f1-b626-4baa-b15d-5c385dfa7ed2.gif" width="100">
</div>

---

## 💡 Component Examples

### Post Component

```jsx
import { useState } from 'react';

const Post = ({ user, content, image }) => {
  const [liked, setLiked] = useState(false);
  
  return (
    <div className="card animate-fade-in">
      <div className="flex items-center gap-3 mb-4">
        <img 
          src={user.avatar} 
          alt={user.name}
          className="w-12 h-12 rounded-full"
        />
        <div>
          <h3 className="font-semibold">{user.name}</h3>
          <p className="text-sm text-gray-500">2 hours ago</p>
        </div>
      </div>
      
      <p className="mb-4">{content}</p>
      
      {image && (
        <img 
          src={image} 
          alt="Post" 
          className="w-full rounded-lg mb-4"
        />
      )}
      
      <div className="flex gap-4">
        <button
          onClick={() => setLiked(!liked)}
          className={`flex items-center gap-2 transition-all ${
            liked ? 'text-red-500' : 'text-gray-500'
          }`}
        >
          <span>❤️</span> Like
        </button>
        <button className="flex items-center gap-2 text-gray-500 hover:text-atlas-blue">
          <span>💬</span> Comment
        </button>
        <button className="flex items-center gap-2 text-gray-500 hover:text-atlas-blue">
          <span>🔄</span> Share
        </button>
      </div>
    </div>
  );
};

export default Post;
```

---

## 🎯 Features Implementation

### Authentication (Firebase Example)

```javascript
// src/firebase.config.js
import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  // ... other config
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
```

### State Management

```jsx
// src/context/UserContext.jsx
import { createContext, useContext, useState } from 'react';

const UserContext = createContext();

export const UserProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  
  return (
    <UserContext.Provider value={{ user, setUser }}>
      {children}
    </UserContext.Provider>
  );
};

export const useUser = () => useContext(UserContext);
```

<div align="center">
<img src="https://user-images.githubusercontent.com/74038190/212284158-e840e285-664b-44d7-b79b-e264b5e54825.gif" width="400">
</div>

---

## 🚢 Deployment

### Deploy to Netlify

[![Deploy to Netlify](https://www.netlify.com/img/deploy/button.svg)](https://app.netlify.com/start/deploy?repository=https://github.com/ADRIANO125/Atlas-Social)

**Steps:**
1. Push your code to GitHub
2. Connect repository to Netlify
3. Configure build settings:
   - **Build Command**: `npm run build`
   - **Publish Directory**: `dist`
4. Add environment variables (if needed)
5. Deploy! 🎉

### Environment Variables

Create a `.env` file:
```env
VITE_FIREBASE_API_KEY=your_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_auth_domain
VITE_FIREBASE_PROJECT_ID=your_project_id
```

---

## 🎨 Customization Guide

### Change Theme Colors

```javascript
// tailwind.config.js
colors: {
  'primary': '#YOUR_COLOR',
  'secondary': '#YOUR_COLOR',
  'accent': '#YOUR_COLOR',
}
```

### Add Dark Mode Toggle

```jsx
import { useState } from 'react';

const ThemeToggle = () => {
  const [darkMode, setDarkMode] = useState(false);
  
  return (
    <button
      onClick={() => {
        setDarkMode(!darkMode);
        document.documentElement.classList.toggle('dark');
      }}
      className="btn-primary"
    >
      {darkMode ? '☀️' : '🌙'}
    </button>
  );
};
```

<div align="center">
<img src="https://user-images.githubusercontent.com/74038190/212281775-b468df30-4edc-4bf8-a4ee-f52e1aaddc86.gif" width="400">
</div>

---

## 📱 Features Roadmap

- [x] User Authentication
- [x] Post Creation & Sharing
- [x] Like & Comment System
- [ ] Real-time Messaging
- [ ] Video Calls
- [ ] Stories Feature
- [ ] Groups & Communities
- [ ] Advanced Search
- [ ] Notifications System
- [ ] Mobile App (React Native)

---

## 🤝 Contributing

Contributions make the open source community amazing! Any contributions are **greatly appreciated**.

1. Fork the Project
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the Branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

<div align="center">
<img src="https://user-images.githubusercontent.com/74038190/212257463-4d082cb4-7483-4eaf-bc25-6dde2628aabd.gif" width="100">
</div>

---

## 📝 License

Distributed under the MIT License. See `LICENSE` file for more information.

---

## 📬 Contact & Support

<div align="center">

**ADRIANO125**

[![GitHub](https://img.shields.io/badge/GitHub-ADRIANO125-181717?style=for-the-badge&logo=github)](https://github.com/ADRIANO125)
[![Portfolio](https://img.shields.io/badge/Portfolio-Visit-6366F1?style=for-the-badge&logo=google-chrome&logoColor=white)](https://venom-portfolio.netlify.app/)
[![Atlas Social](https://img.shields.io/badge/Atlas_Social-Live-8B5CF6?style=for-the-badge&logo=netlify&logoColor=white)](https://atlas-social07.netlify.app/)

<img src="https://user-images.githubusercontent.com/74038190/212284158-e840e285-664b-44d7-b79b-e264b5e54825.gif" width="400">

### 🌟 If you like this project, give it a star!

</div>

---

## 🙏 Acknowledgments

- [React Icons](https://react-icons.github.io/react-icons/)
- [Heroicons](https://heroicons.com/)
- [Unsplash](https://unsplash.com/) for images
- [Netlify](https://www.netlify.com/) for hosting
- Amazing open source community

<div align="center">

### 💙 Made with Passion and Code

<img src="https://user-images.githubusercontent.com/74038190/216122041-518ac897-8d92-4c6b-9b3f-ca01dcaf38ee.png" width="200" />

**⭐ Don't forget to star this repository!**

<img src="https://user-images.githubusercontent.com/74038190/212284100-561aa473-3905-4a80-b561-0d28506553ee.gif" width="700">

</div>
