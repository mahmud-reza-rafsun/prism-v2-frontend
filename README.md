# 🏢 National Prism ERP — FMCG Distribution Management System

> Enterprise-grade FMCG distribution management platform with territory hierarchy, stock ledger engine, STT workflow, advanced audit system, and real-time reporting.

**Status:** In Development | **Version:** 1.0.0 | **License:** Proprietary

---

## 📖 Project Overview

National Prism ERP is a complete enterprise resource planning system designed for large-scale FMCG (Fast-Moving Consumer Goods) distribution companies. Inspired by real-world workflows from companies like BAT, Unilever, Akij, PRAN, Square, and others, this system manages the entire distribution lifecycle from warehouse to retail outlet.

**This is NOT a simple CRUD application.** It's a production-grade enterprise system with:

- ✅ Multi-level organizational hierarchy
- ✅ Territory-based operational management
- ✅ Transaction-based stock ledger
- ✅ Daily sales tracking (STT) workflow
- ✅ Comprehensive audit & correction system
- ✅ Advanced reporting & analytics
- ✅ Role-based access control (RBAC)
- ✅ Error correction workflow

---

## 🎯 Core Capabilities

### 1. **Distribution Management**
- Region → Area → Territory → Point → Route → Outlet hierarchy
- Geographic scope management
- Multi-level operational oversight

### 2. **Stock Ledger System**
- Transaction-based stock tracking
- Opening → Received → IGT → STT → Closing calculations
- Inter-Godown Transfer (IGT) support
- Real-time stock visibility

### 3. **STT (Sales Tracking)**
- Outlet-wise sales entry
- SKU-wise granular tracking
- Route-wise aggregation
- Daily sales submission workflow

### 4. **Territory Operations**
- Route & section management
- Outlet assignment & scheduling
- Section-based visit planning (e.g., Section A: Sun/Mon/Wed)

### 5. **Audit & Compliance**
- Complete action logging (login, STT, stock, shipment, transfers)
- Before/after value tracking
- IP & device tracking
- Unauthorized access detection

### 6. **Correction Workflow**
- Structured error correction process
- Multi-level approval flow
- Audit trail for all corrections
- **Zero silent corrections policy**

### 7. **Advanced Reporting**
- Sales reports (SKU, Brand, Segment)
- Geographic reports (Route, Point, Territory, Area, Region)
- Performance analytics
- Export to Excel, CSV, PDF

---

## 🧭 Organizational Hierarchy

```
SUPER_ADMIN
├── ADMIN
│   ├── MANAGING_DIRECTOR
│   │   ├── REGIONAL_MANAGER
│   │   │   ├── AREA_MANAGER
│   │   │   │   ├── TERRITORY_OFFICER
│   │   │   │   │   ├── BUSINESS_MANAGER
│   │   │   │   │   │   ├── POINT_INCHARGE
│   │   │   │   │   │   │   ├── SALES_REPRESENTATIVE
│   │   │   │   │   │   │   │   └── RETAILER
│   ├── FINANCE_CONTROLLER
│   ├── ACCOUNTS_OFFICER
│   ├── TECH_SUPPORT
│   └── AUDITOR
```

---

## 🌍 Geographic Hierarchy

```
Region (3-4 Areas)
└── Area (3-4 Territories)
    └── Territory (6-7 Points)
        └── Point
            └── Route (unique number per SR)
                └── Outlet (unique code)
```

---

## 📊 Core Data Models

### SKU (Stock Keeping Unit)
```
- Brand
- Segment
- Family
- SKU Name
- Pack Size
- HL Conversion (Hectoliters)
```

### Outlet
```
- Outlet Name & Code
- Geographic location (Region/Area/Territory/Point)
- Route & Section assignment
- Owner details & contact
- Physical address
```

### Stock Ledger Entry
```
Opening Stock
+ Received Stock (Shipment)
+ IGT In (Transfer from other point)
- IGT Out (Transfer to other point)
- STT Sales (After Point Final Submit)
= Closing Stock
```

---

## 🛣️ Route & Section System

Each Sales Representative has:
- **Unique Route Number** (e.g., Route 101)
- **Assigned Outlets** (multiple per route)
- **Assigned Section** (visit schedule)

**Example:**
```
Route: 101
├── Section A → Sunday, Monday, Wednesday
├── Section B → Tuesday, Thursday, Saturday
└── (Sunday rest)
```

---

## 📱 STT (Sales Tracking) Workflow

### Daily Flow:
1. **SR Entry** → Enter outlet-wise sales per SKU
2. **Route Submission** → Soft submit (completable at route level)
3. **Point Final Submit** → Hard closing (locks stock & reports)
4. **12 AM Archival** → Previous day archived, new day initialized

### Key Rules:
- ❌ STT does **NOT** reduce stock instantly
- ✅ Stock deduction happens **only after Point Final Submit**
- ✅ Daily archive at 12 AM (previous closing → next opening)

---

## 📦 Stock Management Rules

### Opening Stock
- Previous day's closing stock becomes opening stock

### STT Impact
- Tracked but not deducted until Point Final Submit
- Allows for corrections before finalization

### Final Submit Behavior
- **SR Final Submit:** Soft submit only, editable
- **Point Final Submit:** Hard closing, locked, no edits allowed

---

## 🔄 IGT (Inter-Godown Transfer) System

One territory/point can transfer stock to another:
- Tracked in stock ledger
- Audit logged
- Requires approval based on approval flow

### Approval Flow (Real-world based):
- Phone call confirmation
- WhatsApp verification
- Verbal approval
- Software doesn't enforce strict workflow (mirrors real operations)

---

## 🧾 Audit Log System

### Tracked Events:
- Login/Logout
- STT changes
- Stock changes
- Shipment entries
- Transfers (IGT)
- Corrections
- Unauthorized access attempts
- Report exports

### Audit Log Contains:
- **Who** (User ID, Role)
- **What** (Action type)
- **When** (Timestamp)
- **Before Value** (Previous state)
- **After Value** (New state)
- **IP Address**
- **Device Info**
- **Reason** (If correction)

---

## 🚨 Error Correction System

### Correction Workflow:
```
Point/BM (identifies error)
  ↓
TO (Territory Officer review)
  ↓
Tech Support Team (approval)
  ↓
System applies correction
  ↓
Audit Log (complete trace)
```

### Key Rule:
**❌ No silent corrections | ❌ No direct DB edits**

Every correction must be:
- Explicitly approved
- Fully logged
- Completely traceable

---

## 📊 Reporting & Export

### Report Types:

**Sales Reports:**
- SKU-wise analysis
- Brand-wise breakdown
- Segment-wise performance

**Geographic Reports:**
- Route-wise summary
- Point-wise analysis
- Territory-wise overview
- Area-wise breakdown
- Region-wise consolidation

**Performance Reports:**
- SR performance metrics
- Outlet productivity
- Coverage analysis

### Export Formats:
- Excel (.xlsx)
- CSV
- PDF

---

## 🔐 Role-Based Access Control (RBAC)

Each role has scoped access and restricted permissions:

| Role | Access Scope |
|------|--------------|
| SUPER_ADMIN | All systems |
| REGIONAL_MANAGER | Entire region |
| AREA_MANAGER | Assigned area + territories |
| TERRITORY_OFFICER | Assigned territory + points |
| BUSINESS_MANAGER | Assigned territory points |
| POINT_INCHARGE | Assigned point only |
| SALES_REPRESENTATIVE | Own route outlets only |
| FINANCE_CONTROLLER | Financial data only |
| AUDITOR | Read-only audit logs |

---

## 🏗️ Technology Stack

### Frontend
- **Framework:** Next.js 15+ (TypeScript)
- **Styling:** Tailwind CSS
- **UI Components:** ShadCN UI
- **State Management:** TanStack Query (React Query)
- **Forms:** React Hook Form + Zod validation
- **Charts:** Recharts or Chart.js
- **Tables:** TanStack Table (React Table)

### Backend
- **Framework:** NestJS (with TypeScript)
- **ORM:** Prisma
- **Database:** PostgreSQL 15+
- **Authentication:** JWT + NextAuth.js
- **Validation:** Class Validator + Transformer
- **Caching:** Redis (for real-time data)
- **Job Queue:** BullMQ (for async operations)

### Tools & Libraries
- **Excel Import/Export:** ExcelJS
- **PDF Generation:** PDFKit / html2pdf
- **Error Tracking:** Sentry
- **Logging:** Winston or Pino
- **API Documentation:** Swagger/OpenAPI
- **Testing:** Jest + Supertest

### Infrastructure
- **Deployment:** Docker + Docker Compose
- **Hosting:** AWS / Railway / Render
- **Database:** PostgreSQL on cloud
- **CDN:** Cloudflare / AWS CloudFront
- **Version Control:** Git + GitHub

---

## 📋 Database Schema Overview

### Key Tables:
```
users
├── id, email, password, role
├── personal info, contact
└── timestamps

roles
├── id, name, permissions
└── hierarchy level

organizations (Region/Area/Territory/Point)
├── geographic hierarchy
├── parent_id relationships
└── metadata

outlets
├── outlet_code, name, location
├── route_id, section
├── contact details
└── status

skus
├── sku_code, name
├── brand, segment, family
├── pack_size, hl_conversion
└── pricing

stock_ledger
├── point_id, sku_id, date
├── opening, received, igt_in, igt_out
├── stt_sales, closing
└── transaction references

stt_entries
├── sr_id, route_id, outlet_id
├── date, sku_id, quantity
├── status (draft, submitted, finalized)
└── timestamps

audit_logs
├── user_id, action_type
├── before_value, after_value
├── ip, device, reason
└── timestamp

corrections
├── error_type, affected_record
├── status (pending, approved, applied)
├── approval_chain
└── audit_reference
```

---

## 🧠 Architecture Principles

### 1. Stock Ledger Architecture
- **Transaction-based** (not direct stock updates)
- Everything recorded as ledger entries
- Immutable historical records
- Enables auditability

### 2. Audit-First Design
- Every action is logged
- No silent changes
- Complete before/after tracking
- Traceable correction workflow

### 3. Workflow-Based Logic
- Not simple CRUD
- Explicit state transitions
- Approval gates
- Multi-step processes

### 4. Geographic Scoping
- Hierarchical access control
- Territory-aware queries
- Cascading permissions
- Data isolation per level

---

## 🚀 Development Roadmap

### **Phase 1: Foundation** (Week 1-2)
- [ ] Project setup (Next.js + NestJS + PostgreSQL)
- [ ] Database schema design & migration
- [ ] Authentication & JWT implementation
- [ ] Role-based access control middleware

### **Phase 2: Master Data** (Week 3-4)
- [ ] Region, Area, Territory, Point CRUD
- [ ] Route management
- [ ] Outlet management (with excel import)
- [ ] Bulk upload system

### **Phase 3: SKU System** (Week 5)
- [ ] SKU master data
- [ ] Brand/Segment/Family hierarchy
- [ ] SKU pricing & conversions

### **Phase 4: Stock Ledger** (Week 6-7)
- [ ] Stock ledger design & transactions
- [ ] IGT (Inter-Godown Transfer) workflow
- [ ] Stock calculation engine
- [ ] Real-time stock queries

### **Phase 5: STT (Sales) System** (Week 8-9)
- [ ] SR sales entry interface
- [ ] Outlet-wise SKU-wise tracking
- [ ] Route aggregation
- [ ] Daily submission workflow

### **Phase 6: Final Submit & Locking** (Week 10)
- [ ] SR final submit (soft)
- [ ] Point final submit (hard)
- [ ] Stock finalization
- [ ] Report locking

### **Phase 7: Reports & Analytics** (Week 11-12)
- [ ] Sales reports (SKU, Brand, Segment)
- [ ] Geographic reports (Route, Point, Territory, Area, Region)
- [ ] Performance analytics
- [ ] Export functionality

### **Phase 8: Audit & Correction** (Week 13-14)
- [ ] Comprehensive audit logging
- [ ] Correction workflow engine
- [ ] Multi-level approvals
- [ ] Error tracking & resolution

### **Phase 9: Polish & Testing** (Week 15+)
- [ ] End-to-end testing
- [ ] Performance optimization
- [ ] Security audit
- [ ] Documentation

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ (using Bun as package manager)
- PostgreSQL 15+
- Redis (optional, for caching)
- Docker (recommended)

### Installation

```bash
# Clone repository
git clone <repo-url>
cd national-prism-erp

# Install dependencies
bun install

# Setup environment variables
cp .env.example .env.local

# Database setup
bun prisma migrate dev
bun prisma db seed

# Start development server
bun dev
```

### Environment Variables
```env
# Database
DATABASE_URL=postgresql://user:password@localhost:5432/prism_erp

# JWT
JWT_SECRET=your-secret-key
JWT_EXPIRATION=24h

# Redis (optional)
REDIS_URL=redis://localhost:6379

# App
APP_URL=http://localhost:3000
API_URL=http://localhost:3001

# Payment Gateway (future)
BKASH_API_KEY=xxx
NAGAD_API_KEY=xxx
```

---

## 📁 Project Structure

```
national-prism-erp/
├── frontend/                 # Next.js frontend
│   ├── app/
│   │   ├── (auth)/
│   │   ├── (dashboard)/
│   │   │   ├── outlets/
│   │   │   ├── sales/
│   │   │   ├── stock/
│   │   │   ├── reports/
│   │   │   └── audit/
│   │   └── layout.tsx
│   ├── components/
│   ├── hooks/
│   ├── lib/
│   ├── public/
│   └── styles/
├── backend/                  # NestJS backend
│   ├── src/
│   │   ├── auth/
│   │   ├── roles/
│   │   ├── geography/
│   │   ├── outlets/
│   │   ├── skus/
│   │   ├── stock/
│   │   ├── stt/
│   │   ├── reports/
│   │   ├── audit/
│   │   ├── corrections/
│   │   └── main.ts
│   ├── prisma/
│   │   ├── schema.prisma
│   │   └── migrations/
│   └── test/
├── docker-compose.yml
├── .env.example
└── README.md
```

---

## 🧪 Testing

```bash
# Run tests
bun test

# Run with coverage
bun test:coverage

# Integration tests
bun test:integration

# E2E tests
bun test:e2e
```

---

## 📚 API Documentation

Swagger documentation available at: `http://localhost:3001/api/docs`

Key endpoints:
```
POST   /auth/login
POST   /auth/register
GET    /outlets
POST   /outlets/bulk-import
GET    /stock-ledger/:pointId
POST   /stt/entry
POST   /stt/submit
POST   /reports/sales
GET    /audit-logs
```

---

## 🔒 Security Considerations

- ✅ JWT-based authentication
- ✅ Role-based access control at middleware level
- ✅ Request validation & sanitization
- ✅ SQL injection prevention (Prisma ORM)
- ✅ CORS configuration
- ✅ Rate limiting on sensitive endpoints
- ✅ Audit logging for compliance
- ✅ Encrypted sensitive data fields

---

## 📈 Performance Optimizations

- Database indexing on frequently queried fields
- Redis caching for stock data
- Pagination for large datasets
- BullMQ for async report generation
- CDN for static assets
- Query optimization in Prisma

---

## 🤝 Contributing

1. Create a feature branch (`git checkout -b feature/amazing-feature`)
2. Commit changes (`git commit -m 'Add amazing feature'`)
3. Push to branch (`git push origin feature/amazing-feature`)
4. Open a Pull Request
5. Ensure CI/CD passes

---

## 📝 License

Proprietary. All rights reserved.

---

## 👥 Team

- **Project Lead:** [Your Name]
- **Backend Lead:** [Team Member]
- **Frontend Lead:** [Team Member]

---

## 📞 Support

For issues, bugs, or questions:
- Create an issue in GitHub
- Contact tech support team
- Email: support@nationalprism.com

---

## 🙏 Acknowledgments

- Inspired by real FMCG distribution workflows
- Built with enterprise-grade architecture principles
- Following industry best practices for ERP systems

---

**Maintained by:** Rafsun