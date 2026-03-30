# 🏥 MediCare HMS — Backend API

Node.js + Express + MongoDB backend for the Hospital Management System.

## Tech Stack
- **Node.js** + **Express.js**
- **MongoDB** + **Mongoose**
- **Clerk** — Authentication
- **Stripe** — Payments
- **Cloudinary** + **Multer** — File uploads

## Setup

### 1. Install dependencies
```bash
npm install
```

### 2. Configure environment
```bash
cp .env.example .env
```
Fill in all values in `.env`:
| Variable | Where to get |
|---|---|
| `MONGO_URI` | [mongodb.com/atlas](https://mongodb.com/atlas) |
| `CLERK_SECRET_KEY` | Clerk Dashboard → API Keys |
| `STRIPE_SECRET_KEY` | Stripe Dashboard → Developers |
| `STRIPE_WEBHOOK_SECRET` | Stripe Dashboard → Webhooks |
| `CLOUDINARY_*` | Cloudinary Dashboard |

### 3. Run
```bash
npm run dev   # development
npm start     # production
```

Server runs at: `http://localhost:5000`

## API Endpoints

### Auth
| Method | Route | Description |
|---|---|---|
| POST | `/api/auth/sync` | Sync Clerk user to DB |
| GET  | `/api/auth/me`   | Get current user |

### Admin *(requires role: admin)*
| Method | Route | Description |
|---|---|---|
| GET    | `/api/admin/dashboard`       | Stats |
| POST   | `/api/admin/add-doctor`      | Add doctor (+ image upload) |
| DELETE | `/api/admin/doctor/:id`      | Remove doctor |
| GET    | `/api/admin/appointments`    | All appointments |
| GET    | `/api/admin/users`           | All users |
| PATCH  | `/api/admin/approve-doctor`  | Approve/reject doctor |
| PATCH  | `/api/admin/user/:id/status` | Toggle user active status |

### Doctor *(requires role: doctor)*
| Method | Route | Description |
|---|---|---|
| GET   | `/api/doctor/dashboard`        | Stats + recent appointments |
| GET   | `/api/doctor/appointments`     | All appointments |
| PATCH | `/api/doctor/appointment/:id`  | Update status/notes |
| POST  | `/api/doctor/prescription`     | Add prescription |
| PATCH | `/api/doctor/profile`          | Update profile |
| PATCH | `/api/doctor/availability`     | Update slots |

### Patient *(requires role: patient)*
| Method | Route | Description |
|---|---|---|
| GET   | `/api/patient/doctors`                  | List approved doctors |
| GET   | `/api/patient/doctors/:id`              | Doctor detail |
| POST  | `/api/patient/book-appointment`         | Book appointment |
| GET   | `/api/patient/appointments`             | My appointments |
| PATCH | `/api/patient/appointment/:id/cancel`   | Cancel appointment |
| GET   | `/api/patient/prescriptions`            | My prescriptions |
| POST  | `/api/patient/upload-report`            | Upload medical report |
| GET   | `/api/patient/reports`                  | My reports |
| PATCH | `/api/patient/profile`                  | Update profile |

### Payment
| Method | Route | Description |
|---|---|---|
| POST | `/api/payment/create-checkout-session` | Create Stripe session |
| POST | `/api/payment/webhook`                 | Stripe webhook |
| GET  | `/api/payment/status/:appointmentId`   | Check payment status |

## Stripe Webhook (Local Testing)
```bash
stripe listen --forward-to localhost:5000/api/payment/webhook
```

## Frontend Connection
Update your frontend `.env`:
```
VITE_API_BASE_URL=http://localhost:5000/api
```
