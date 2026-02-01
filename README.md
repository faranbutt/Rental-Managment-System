# 🌙 Moonlight Rentals - Rental Management System



A modern, full-stack **Rental Management System** built with Next.js, Electron, and Node.js. Streamline your rental operations with intuitive inventory management, order tracking, invoicing, and customer management – all in one desktop application.

![ui-frontend](images/software-ui.png)

---

## 🌟 Key Features

- **📦 Inventory Management** - Track equipment, vehicles, or assets with real-time availability
- **📝 Order & Rental Processing** - Create and manage rental agreements and orders
- **🧾 Invoice Generation** - Auto-generate professional invoices with payment tracking
- **💬 Quotation System** - Create and send custom quotes to clients
- **💻 Cross-Platform Desktop App** - Works on Windows, macOS, and Linux via Electron
- **🔒 Secure Authentication** - JWT-based login with role-based access control
---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|------------|
| **Frontend** | Next.js 14, TypeScript, Tailwind CSS, Shadcn UI |
| **Desktop** | Electron (with Nextron boilerplate) |
| **Backend** | Node.js, Express.js, TypeScript |
| **Database** | PostgreSQL with Drizzle ORM |
| **Auth** | JWT, bcryptjs |
| **Build Tools** | Vite, esbuild |

---

## 📋 Prerequisites

- Node.js v18+ 
- PostgreSQL v14+
- npm or yarn
- Git

---

## 🚀 Installation & Setup

### 1. Clone Repository
```bash
git clone https://github.com/faranbutt/Moon-Lights-Rental-Management-.git
cd "Moon-Lights-Rental-Management-" 

```

## 2. Backend Setup
```bash
cd backend

# Install dependencies
npm install

# Configure environment
cp .env.example .env
# Edit .env with your values:
# DATABASE_URL="postgres://user:pass@localhost:5432/moonlight_rentals"
# JWT_SECRET="your_strong_secret_here"
# PORT=4000

# Initialize database
npm run db-push

# Start development server
npm run dev
# Server runs at http://localhost:4000
```

## 3. Frontend Setup
```bash
d ../lms-web

# Install dependencies
npm install

# Configure API URL
cp .env.example .env.local
# Set: NEXT_PUBLIC_API_URL="http://localhost:4000"

# Start dev server (Next.js + Electron)
npm run dev
```

## 4. Build Desktop App (Production)
## 🙏 Acknowledgments
Next.js
Electron
Drizzle ORM
Shadcn UI
