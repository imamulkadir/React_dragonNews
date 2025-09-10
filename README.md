# Dragon News 📰

A modern, responsive news application built with React, Vite, and Firebase. Dragon News provides users with categorized news content, user authentication, and a clean, intuitive interface.

## 🚀 Features

- **📱 Responsive Design**: Mobile-first approach with Tailwind CSS and DaisyUI
- **🔐 User Authentication**: Secure login/register system powered by Firebase Auth
- **📰 News Categories**: Browse news by different categories
- **🔒 Protected Routes**: Private routes for authenticated users
- **⚡ Fast Performance**: Built with Vite for lightning-fast development and builds
- **🎨 Modern UI**: Clean, professional interface with smooth animations
- **📱 PWA Ready**: Optimized for mobile and desktop experiences

## 🛠️ Tech Stack

### Frontend

- **React 19.1.1** - Modern React with latest features
- **Vite 7.1.2** - Fast build tool and development server
- **React Router DOM 7.8.2** - Client-side routing
- **Tailwind CSS 4.1.13** - Utility-first CSS framework
- **DaisyUI 5.1.9** - Tailwind CSS component library

### Backend & Services

- **Firebase 12.2.1** - Authentication and hosting
- **Programming Hero API** - News data source

### Development Tools

- **ESLint** - Code linting and formatting
- **Prettier** - Code formatting
- **PostCSS** - CSS processing
- **Autoprefixer** - CSS vendor prefixing

## 📋 Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v18.0.0 or higher)
- **npm** (v8.0.0 or higher) or **yarn**
- **Git**

## 🚀 Quick Start

### 1. Clone the Repository

```bash
git clone https://github.com/your-username/dargonNews.git
cd dargonNews
```

### 2. Install Dependencies

```bash
npm install
# or
yarn install
```

### 3. Environment Configuration

Create a `.env.local` file in the root directory and add your Firebase configuration:

```bash
# Copy the example file
cp .env.example .env.local
```

Then edit `.env.local` with your Firebase project credentials:

```env
VITE_apiKey=your_firebase_api_key
VITE_authDomain=your_project_id.firebaseapp.com
VITE_projectId=your_firebase_project_id
VITE_storageBucket=your_project_id.appspot.com
VITE_messagingSenderId=your_messaging_sender_id
VITE_appId=your_firebase_app_id
```

### 4. Firebase Setup

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Create a new project or select an existing one
3. Enable Authentication:
   - Go to Authentication > Sign-in method
   - Enable Email/Password authentication
4. Get your Firebase configuration:
   - Go to Project Settings > General
   - Scroll down to "Your apps" section
   - Click on the web app icon or add a new web app
   - Copy the configuration object values to your `.env.local` file

### 5. Start Development Server

```bash
npm run dev
# or
yarn dev
```

The application will be available at `http://localhost:5173`

## 📁 Project Structure

```
dargonNews/
├── public/                 # Static assets
│   └── news.svg
├── src/
│   ├── assets/            # Images and static files
│   ├── components/        # Reusable UI components
│   │   ├── layout-component/
│   │   │   ├── LeftNavbar.jsx
│   │   │   └── RightNavbar.jsx
│   │   ├── FindUs.jsx
│   │   ├── Header.jsx
│   │   ├── LatestNews.jsx
│   │   ├── Navbar.jsx
│   │   ├── NewsCard.jsx
│   │   └── SocialLogin.jsx
│   ├── firebase/          # Firebase configuration
│   │   └── firebase.config.js
│   ├── layouts/           # Layout components
│   │   ├── AuthLayout.jsx
│   │   └── HomeLayout.jsx
│   ├── pages/             # Page components
│   │   ├── CategoryNews.jsx
│   │   ├── Loading.jsx
│   │   ├── Login.jsx
│   │   ├── NewsDetails.jsx
│   │   └── Register.jsx
│   ├── provider/          # Context providers
│   │   └── AuthProvider.jsx
│   ├── routes/            # Routing configuration
│   │   ├── PrivateRoute.jsx
│   │   └── router.jsx
│   ├── App.css
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── dist/                  # Build output
├── .env.example          # Environment variables template
├── .env.local            # Local environment variables (create this)
├── firebase.json         # Firebase hosting configuration
├── package.json
├── tailwind.config.js    # Tailwind CSS configuration
├── vite.config.js        # Vite configuration
└── README.md
```

## 🔧 Available Scripts

| Script            | Description                              |
| ----------------- | ---------------------------------------- |
| `npm run dev`     | Start development server with hot reload |
| `npm run build`   | Build the application for production     |
| `npm run preview` | Preview the production build locally     |
| `npm run lint`    | Run ESLint to check for code issues      |

## 🌐 API Integration

The application integrates with the Programming Hero API for news data:

- **Categories**: `https://openapi.programming-hero.com/api/news/category/{id}`
- **News Details**: `https://openapi.programming-hero.com/api/news/{id}`

## 🔐 Authentication Flow

1. **Registration**: Users can create accounts with email and password
2. **Login**: Secure authentication with Firebase Auth
3. **Protected Routes**: News details require authentication
4. **Profile Management**: Users can update their profiles

## 🎨 Styling & UI

- **Tailwind CSS**: Utility-first CSS framework
- **DaisyUI**: Pre-built components for rapid development
- **Custom Fonts**: Poppins font family for modern typography
- **Dark Mode**: Built-in dark mode support
- **Responsive**: Mobile-first responsive design

## 🚀 Deployment

### Firebase Hosting

1. Install Firebase CLI:

```bash
npm install -g firebase-tools
```

2. Login to Firebase:

```bash
firebase login
```

3. Initialize Firebase in your project:

```bash
firebase init hosting
```

4. Build and deploy:

```bash
npm run build
firebase deploy
```

### Other Hosting Platforms

The application can be deployed to any static hosting service:

- **Vercel**: Connect your GitHub repository
- **Netlify**: Drag and drop the `dist` folder
- **GitHub Pages**: Use GitHub Actions for automated deployment

## 🔧 Configuration

### Environment Variables

| Variable                 | Description                  | Required |
| ------------------------ | ---------------------------- | -------- |
| `VITE_apiKey`            | Firebase API key             | Yes      |
| `VITE_authDomain`        | Firebase auth domain         | Yes      |
| `VITE_projectId`         | Firebase project ID          | Yes      |
| `VITE_storageBucket`     | Firebase storage bucket      | Yes      |
| `VITE_messagingSenderId` | Firebase messaging sender ID | Yes      |
| `VITE_appId`             | Firebase app ID              | Yes      |

### Tailwind Configuration

The project uses a custom Tailwind configuration with:

- Poppins font family
- DaisyUI plugin integration
- Dark mode support
- Custom color schemes

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Commit your changes: `git commit -m 'Add some amazing feature'`
4. Push to the branch: `git push origin feature/amazing-feature`
5. Open a Pull Request

## 📝 Code Style

- **ESLint**: Configured with React-specific rules
- **Prettier**: Automatic code formatting
- **Conventional Commits**: Follow conventional commit messages
- **Component Structure**: Functional components with hooks

## 🐛 Troubleshooting

### Common Issues

1. **Firebase Configuration Error**
   - Ensure all environment variables are correctly set
   - Verify Firebase project settings
   - Check if Authentication is enabled

2. **Build Errors**
   - Clear node_modules and reinstall: `rm -rf node_modules && npm install`
   - Check for TypeScript errors if using TypeScript

3. **Routing Issues**
   - Ensure all routes are properly configured in `router.jsx`
   - Check for typos in route paths

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👥 Authors

- **Imamul Kadir** - _Initial work_ - [Imamul Kadir](https://github.com/imamulkadir)

## 🙏 Acknowledgments

- [Programming Hero](https://www.programming-hero.com/) for the news API
- [Firebase](https://firebase.google.com/) for authentication services
- [Tailwind CSS](https://tailwindcss.com/) for the utility-first CSS framework
- [DaisyUI](https://daisyui.com/) for beautiful components

## 📞 Support

If you have any questions or need help, please:

- Open an issue on GitHub
- Contact the development team
- Check the documentation

---

**Happy Coding! 🚀**
