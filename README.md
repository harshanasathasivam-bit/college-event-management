# 🎓 College Event Registration System

A modern, responsive web application for managing college events and student registrations.

## ✨ Features

- **Event Browsing**: Beautiful card-based layout to view all upcoming events
- **Student Registration**: Easy registration form with validation
- **Admin Dashboard**: Complete event management system with statistics
- **Modern Design**: Glassmorphism effects, smooth animations, and responsive layout
- **No Backend Required**: Runs entirely in the browser using localStorage

## 🚀 Live Demo

**[View Live Demo](https://harshanasathasivam-bit.github.io/college-event-management/)**

## 📸 Screenshots

### Student Portal
Browse and register for events with a stunning interface.

### Admin Dashboard
Manage events and view registrations with comprehensive statistics.

## 🛠️ Technologies Used

- **Frontend**: HTML5, CSS3, Vanilla JavaScript
- **Storage**: Browser localStorage
- **Design**: Custom CSS with glassmorphism and gradient effects
- **Fonts**: Google Fonts (Inter)

## 💻 Local Development

### Running Locally

1. Clone the repository:
```bash
git clone https://github.com/YOUR-USERNAME/college-event-management.git
cd college-event-management
```

2. Open the application:
   - Simply open `public/index.html` in your browser
   - Or use a local server:
   ```bash
   # Using Python
   python -m http.server 8000
   
   # Using Node.js
   npx http-server public
   ```

3. Access the application:
   - Student Portal: `http://localhost:8000/`
   - Admin Panel: `http://localhost:8000/admin.html`

### Full-Stack Version (Optional)

This repository also includes a Node.js backend with SQLite database:

```bash
npm install
npm start
```

Then visit `http://localhost:3000`

## 📁 Project Structure

```
college-event-management/
├── public/                 # Static files for GitHub Pages
│   ├── index.html         # Main event listing page
│   ├── admin.html         # Admin dashboard
│   ├── css/
│   │   └── style.css      # Complete styling
│   └── js/
│       ├── mock-data.js   # localStorage data manager
│       ├── main.js        # Student portal logic
│       └── admin.js       # Admin panel logic
├── server.js              # Express server (optional)
├── database.js            # SQLite database (optional)
└── package.json           # Dependencies
```

## 🎨 Design Highlights

- **Glassmorphism**: Frosted glass effects with backdrop blur
- **Vibrant Gradients**: Eye-catching color schemes
- **Smooth Animations**: Fade-in, slide-up, and hover effects
- **Responsive**: Works on desktop, tablet, and mobile
- **Premium Typography**: Inter font family

## 📝 Usage

### For Students

1. Visit the main page
2. Browse available events
3. Click "Register Now" on any event
4. Fill out the registration form
5. Submit to complete registration

### For Administrators

1. Visit the admin panel (`/admin.html`)
2. View dashboard statistics
3. Create, edit, or delete events
4. View and manage registrations

## 🔄 Data Persistence

The static version uses browser localStorage to store data. Data persists across sessions but is local to each browser. To reset data, clear your browser's localStorage.

## 🚀 Deployment

### GitHub Pages

1. Push your code to GitHub
2. Go to repository Settings → Pages
3. Select source: `main` branch, `/public` folder
4. Save and wait for deployment
5. Access at: `https://YOUR-USERNAME.github.io/REPO-NAME/`

## 📄 License

MIT License - feel free to use this project for your college or institution!

## 🤝 Contributing

Contributions are welcome! Feel free to open issues or submit pull requests.

## 📧 Contact

For questions or support, please open an issue in the repository.

---

Made with ❤️ for college event management
