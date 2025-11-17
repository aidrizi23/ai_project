# Online Store - Full Stack E-Commerce Application

A professional, fully-featured e-commerce platform built with .NET 8 Web API and Next.js 14. This application includes all the essential features of a modern online store including user authentication, product management, shopping cart, checkout, order management, and reviews.

## 🚀 Features

### Frontend (Next.js 14)
- **Modern UI**: Built with Tailwind CSS and shadcn/ui components
- **Responsive Design**: Fully optimized for mobile, tablet, and desktop
- **Smooth Animations**: Framer Motion for fluid user experience
- **Product Catalog**: Browse, search, filter, and sort products
- **Product Details**: Detailed product pages with image galleries and reviews
- **Shopping Cart**: Full cart management with quantity updates
- **Checkout Process**: Complete checkout flow with address management
- **User Authentication**: Register, login, and profile management
- **Order History**: View past orders and track status
- **Product Reviews**: Rate and review purchased products
- **Admin Dashboard**: Manage products, orders, and categories (admin only)

### Backend (.NET 8 Web API)
- **RESTful API**: Clean, well-structured API endpoints
- **JWT Authentication**: Secure token-based authentication
- **Entity Framework Core**: Database ORM with migrations support
- **Role-Based Authorization**: Customer and Admin roles
- **Comprehensive Models**: User, Product, Category, Cart, Order, Review, Address
- **Business Logic**: Complete service layer for all operations
- **CORS Support**: Configured for frontend integration
- **Swagger Documentation**: Interactive API documentation
- **Database Seeding**: Pre-populated with sample data

## 📋 Prerequisites

### Backend
- .NET 8.0 SDK or later (or create files manually as shown in the code)
- SQL Server, PostgreSQL, or use In-Memory Database (for development)

### Frontend
- Node.js 18.x or later
- npm or yarn

## 🛠️ Installation & Setup

### Backend Setup

1. **Navigate to the backend directory**:
   ```bash
   cd backend/OnlineStore.API
   ```

2. **Configure the database** (Optional):
   By default, the application uses an In-Memory database for easy setup. To use SQL Server or PostgreSQL, edit `Program.cs` and uncomment the respective configuration.

3. **Run with .NET SDK** (if installed):
   ```bash
   dotnet restore
   dotnet run
   ```

   The API will start at `http://localhost:5000`

4. **Access Swagger Documentation**:
   Open `http://localhost:5000/swagger` in your browser

### Frontend Setup

1. **Navigate to the frontend directory**:
   ```bash
   cd frontend
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Configure environment variables**:
   Create a `.env.local` file:
   ```bash
   cp .env.example .env.local
   ```

   Edit `.env.local`:
   ```
   NEXT_PUBLIC_API_URL=http://localhost:5000/api
   ```

4. **Run the development server**:
   ```bash
   npm run dev
   ```

   The application will start at `http://localhost:3000`

## 🔐 Demo Credentials

**Admin Account**:
- Email: `admin@store.com`
- Password: `Admin@123`

## 📁 Project Structure

```
ai_project/
├── backend/OnlineStore.API/     # .NET Web API
│   ├── Controllers/             # API endpoints
│   ├── Models/                  # Database entities
│   ├── DTOs/                    # Data transfer objects
│   ├── Services/                # Business logic
│   ├── Data/                    # DbContext
│   ├── Helpers/                 # JWT helper
│   └── Program.cs               # Entry point
└── frontend/                    # Next.js application
    ├── app/                     # Pages (App Router)
    ├── components/              # React components
    ├── lib/                     # Utilities & API client
    ├── types/                   # TypeScript types
    └── hooks/                   # Custom hooks
```

## 🔌 Key API Endpoints

- **Auth**: `/api/auth/register`, `/api/auth/login`, `/api/auth/profile`
- **Products**: `/api/products` (GET, POST, PUT, DELETE)
- **Categories**: `/api/categories`
- **Cart**: `/api/cart`, `/api/cart/items`
- **Orders**: `/api/orders`
- **Reviews**: `/api/reviews`
- **Addresses**: `/api/addresses`

## 🎨 Technologies

### Backend
- ASP.NET Core 8.0, Entity Framework Core, JWT Bearer, BCrypt.Net, Swagger

### Frontend
- Next.js 14, TypeScript, Tailwind CSS, shadcn/ui, Framer Motion, Zustand, Axios

## 🚀 Deployment

### Backend
1. Update `appsettings.json` with production settings
2. Configure database connection
3. Set strong JWT key
4. Publish: `dotnet publish -c Release`

### Frontend
1. Update environment variables
2. Build: `npm run build`
3. Deploy to Vercel, Netlify, etc.

---

**Built with ❤️ using .NET and Next.js**
