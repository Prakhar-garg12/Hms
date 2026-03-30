# 🏥 MediCare — Hospital Management System (Frontend)

A complete, production-ready frontend for a Hospital Management System built with React + Vite, Tailwind CSS, and Clerk Authentication.

## Tech Stack

- ⚛️ **React 18** + **Vite**
- 🎨 **Tailwind CSS**
- 🔐 **Clerk Authentication**
- 🔀 **React Router DOM v6**
- 📡 **Axios** (API services ready)
- 🗂️ **Context API** (global state)

## Features

- **3 Role-Based Dashboards**: Admin, Doctor, Patient
- **Public Pages**: Home, Doctors List, Doctor Detail
- **Patient**: Book Appointment (3-step), My Appointments, Prescriptions, Upload Reports, Profile
- **Doctor**: Dashboard, Appointments, Add Prescription, Availability Slots, Profile
- **Admin**: Dashboard, Add/Manage Doctors, All Appointments, Users Management
- **Responsive UI** with clean medical design
- **Dummy data** for all entities
- **Stripe payment UI** placeholder
- **Cloudinary upload** placeholder

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Setup environment variables

```bash
cp .env.sample .env
```

Edit `.env` and add your Clerk Publishable Key:

```
VITE_CLERK_PUBLISHABLE_KEY=pk_test_your_key_here
```

Get your key from [clerk.com](https://clerk.com) → Create Application → API Keys.

### 3. Run the development server

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173)

## Setting User Roles (Clerk)

After signing up, go to **Clerk Dashboard → Users → [user] → Public Metadata** and add:

```json
{ "role": "admin" }
```

Use `"doctor"` or `"patient"` for other roles.

## Folder Structure

```
src/
├── components/
│   ├── common/       # DoctorCard, AppointmentCard, DashboardCard, Modal, LoadingSpinner, ProtectedRoute
│   └── layout/       # Navbar, Sidebar, DashboardLayout
├── context/          # AppContext (global state + toasts)
├── pages/
│   ├── admin/        # AdminDashboard, AddDoctor, ManageDoctors, AllAppointments, UsersManagement
│   ├── doctor/       # DoctorDashboard, DoctorAppointments, AddPrescription, DoctorProfile, AvailabilitySlots
│   ├── patient/      # PatientDashboard, BookAppointment, MyAppointments, MyPrescriptions, UploadReports, PatientProfile
│   └── public/       # HomePage, DoctorsPage, DoctorDetailPage, AuthPages, NotFound
├── services/
│   └── api.js        # Axios service layer (ready to connect backend)
└── utils/
    └── dummyData.js  # Sample doctors, appointments, prescriptions, users
```

## Build for Production

```bash
npm run build
```
