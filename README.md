# 💇 Luxe Salon & Spa - Salon Booking System

<p align="center">
  A modern, responsive, multi-page Salon & Spa booking application built with <strong>React</strong>, featuring dynamic JSON content, real-time booking forms, admin dashboard, and Web3Forms integration.
</p>

<p align="center">

![React](https://img.shields.io/badge/React-19-blue?logo=react)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6-yellow?logo=javascript)
![Vite](https://img.shields.io/badge/Vite-8-purple?logo=vite)
![React Router](https://img.shields.io/badge/React_Router-v7-red?logo=reactrouter)
![Status](https://img.shields.io/badge/Status-Live-success)
![License](https://img.shields.io/badge/License-MIT-green)

</p>

---

## 🌐 Live Demo

🚀 **Live Website**

**https://salon-booking-system-inky.vercel.app/**

---

# 📖 Overview

Luxe Salon & Spa is a modern client-side salon booking application that simulates a real-world salon website. Customers can browse salon services, search and filter offerings, book appointments through validated forms, send real booking requests using Web3Forms, and explore a beautiful responsive interface.

The application also includes a hidden admin dashboard for viewing bookings stored locally, making it an ideal demonstration project for frontend development using React.

---

# ✨ Features

## 🏠 Modern Multi-Page Website

- Beautiful Landing Page
- About Page
- Services Page
- Booking Page
- Contact Page
- Hidden Admin Dashboard
- 404 Not Found Page

---

## 💇 Dynamic Service Management

- Dynamic service data loaded from JSON
- Search services instantly
- Category filtering
- Service cards
- Featured services

---

## 📅 Appointment Booking

- Booking Modal
- Dedicated Booking Page
- Form Validation
- Date & Time Selection
- Local Storage Backup
- Success Messages

---

## 📧 Real Form Submission

Integrated with **Web3Forms API**

- Contact Form
- Booking Form
- Real Email Notifications
- Fallback Local Storage

---

## 🔒 Hidden Admin Panel

Route

```text
/admin
```

Features

- View Bookings
- Customer Details
- Selected Services
- Booking Date & Time
- Protected with Admin Passcode

Default Passcode

```text
admin123
```

---

## 📱 Fully Responsive

Optimized for

- 💻 Desktop
- 💻 Laptop
- 📱 Tablet
- 📱 Mobile

---

## ⚡ Performance

- Responsive Layout
- Optimized Images
- Dynamic JSON Data
- Modern CSS Animations
- SEO Friendly
- Fast Vite Build

---

# 🛠️ Tech Stack

| Technology | Purpose |
|------------|---------|
| React 19 | Frontend Framework |
| JavaScript (ES6+) | Programming Language |
| React Router DOM | Client-side Routing |
| Vite | Build Tool |
| Vanilla CSS | Styling |
| Web3Forms | Form Submission |
| Local Storage API | Booking Persistence |
| JSON | Dynamic Data |

---

# 📂 Project Structure

```text
salon-booking-system/

├── public/
│
├── src/
│
├── assets/
│   ├── images/
│   └── icons/
│
├── components/
│   ├── Navbar
│   ├── Footer
│   ├── Hero
│   ├── ServiceCard
│   ├── BookingCard
│   ├── BookingModal
│   ├── TestimonialCard
│   ├── TeamCard
│   ├── GalleryCard
│   ├── ContactForm
│   └── LoadingSpinner
│
├── data/
│   ├── services.json
│   ├── testimonials.json
│   ├── gallery.json
│   ├── team.json
│   └── faqs.json
│
├── pages/
│   ├── Home
│   ├── About
│   ├── Services
│   ├── Booking
│   ├── Contact
│   ├── Bookings
│   ├── Admin
│   └── NotFound
│
├── utils/
│   ├── validation.js
│   ├── storage.js
│   └── constants.js
│
├── App.jsx
├── App.css
└── main.jsx
```

---

# 🚀 Getting Started

## 1️⃣ Clone Repository

```bash
git clone https://github.com/your-username/salon-booking-system.git
```

Move into the project

```bash
cd salon-booking-system
```

---

## 2️⃣ Install Dependencies

```bash
npm install
```

---

## 3️⃣ Configure Web3Forms

Open

```text
src/utils/constants.js
```

Replace

```javascript
export const WEB3FORMS_ACCESS_KEY = "YOUR_ACCESS_KEY";
```

with your actual Web3Forms access key.

---

## 4️⃣ Start Development Server

```bash
npm run dev
```

Open

```
http://localhost:5173
```

---

## 5️⃣ Build for Production

```bash
npm run build
```

---

# 🌍 Deployment

The project is deployed on **Vercel**.

### Live URL

**https://salon-booking-system-inky.vercel.app/**

Deployment Steps

1. Push project to GitHub
2. Import repository into Vercel
3. Configure build settings
4. Deploy

---

# 📋 Application Workflow

```text
Home
   │
   ▼
Browse Services
   │
   ▼
Search / Filter
   │
   ▼
Select Service
   │
   ▼
Booking Form
   │
   ▼
Validation
   │
   ▼
Web3Forms API
   │
   ▼
Email Sent
   │
   ▼
Save to Local Storage
   │
   ▼
Admin Dashboard
```

---

# 🎯 Future Improvements

- Authentication
- User Profiles
- Online Payments
- Booking History
- Appointment Reminders
- Calendar Integration
- Service Reviews
- Dark Mode
- Multi-language Support

---

# 👨‍💻 Author

**Mohammad Arsalan**

BS Computer Science Student

React Developer | Flutter Developer | AI Enthusiast

---

# ⭐ If you like this project

Please consider giving it a **Star ⭐** on GitHub.
