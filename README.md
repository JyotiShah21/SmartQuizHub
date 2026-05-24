# 🎯 SmartQuizHub

> A centralized MCQ Management Platform for Subject Matter Experts (SMEs) and Admins to collaboratively **create, review, and approve** technical quiz questions through a structured lifecycle workflow.

---

## 📌 Table of Contents

- [About the Project](#-about-the-project)
- [Tech Stack](#-tech-stack)
- [Features](#-features)
- [MCQ Lifecycle](#-mcq-lifecycle)
- [Project Structure](#-project-structure)
- [Getting Started](#-getting-started)
- [API Endpoints](#-api-endpoints)
- [Demo Credentials](#-demo-credentials)
- [Excel Bulk Upload Format](#-excel-bulk-upload-format)

---

## 📖 About the Project

SmartQuizHub solves the problem of scattered, unreviewed MCQ creation across teams. It provides a structured platform where:

- **SMEs** author questions (individually or via bulk Excel upload), submit them for review, and peer-review questions assigned to them.
- **Admins** oversee the full question bank, assign reviewers, and can edit any question at any stage.

All questions go through a mandatory review cycle before being marked as **Approved** and added to the official question bank.

---

## 🛠 Tech Stack

| Layer | Technology |
|-------|-----------|
| **Backend** | Java 17, Spring Boot 3.2, Spring Security, Spring Data JPA |
| **Authentication** | JWT (JSON Web Tokens) |
| **Frontend** | React 18, React Router v6, Axios |
| **Database** | MySQL 8.0 |
| **Excel Processing** | Apache POI |
| **Build Tools** | Maven (Backend), npm (Frontend) |

---

## ✨ Features

### 👨‍💼 SME (Subject Matter Expert)
- ➕ **Add Question** — Create a single MCQ with 4 options, correct answer, difficulty, stack & topic
- 💾 **Save as Draft** — Save work in progress without submitting
- 🚀 **Submit for Review** — Send a question directly into the review queue
- 📋 **My Questions** — View all authored questions with real-time status tracking
- ✏️ **Edit** — Rework any `Draft` or `Rejected` question and resubmit
- 📤 **Bulk Upload** — Upload multiple MCQs at once via Excel (`.xlsx`)
- 🔍 **Pending Reviews** — View, approve, or reject questions assigned for review
- 💬 **Review Comments** — Mandatory reviewer feedback on rejection, visible to author

### 🔐 Admin (All SME features, plus)
- 🏦 **Question Bank** — View all questions across all SMEs in one place
- 👤 **Assign Reviewer** — Assign a reviewer SME per question (filtered by matching technology stack, creator excluded)
- ✏️ **Edit Any Question** — Super-user edit access regardless of question status

---

## 🔄 MCQ Lifecycle

```
   [SME Creates]
        │
        ▼
    ┌────────┐        ┌──────────────────┐
    │ DRAFT  │───────▶│ READY FOR REVIEW │
    └────────┘        └──────────────────┘
        ▲                      │
        │              [Admin assigns reviewer]
    [SME edits]               │
        │                      ▼
        │             ┌────────────────┐
        │             │ UNDER REVIEW   │
        │             └────────────────┘
        │                /          \
        │         [Approve]        [Reject]
        │              /                \
        │             ▼                  ▼
        │       ┌──────────┐       ┌──────────┐
        └───────│ REJECTED │       │ APPROVED │
                └──────────┘       └──────────┘
```

---

## 📁 Project Structure

```
SmartQuizHub/
├── backend/                          # Spring Boot Application
│   ├── pom.xml
│   └── src/main/
│       ├── java/com/smartquizhub/
│       │   ├── config/               # JWT, Security, CORS
│       │   ├── controller/           # REST Controllers
│       │   ├── dto/                  # Request/Response DTOs
│       │   ├── model/                # JPA Entities & Enums
│       │   ├── repository/           # Spring Data JPA Repos
│       │   └── service/              # Business Logic
│       └── resources/
│           ├── application.properties
│           └── data.sql              # Seed data (stacks, topics, users)
│
├── frontend/                         # React Application
│   ├── package.json
│   └── src/
│       ├── api/                      # Axios instance & API calls
│       ├── components/               # Navbar, QuestionForm, StatusBadge
│       ├── context/                  # AuthContext (JWT state)
│       └── pages/
│           ├── Login.jsx
│           ├── sme/                  # SME pages
│           └── admin/                # Admin pages
│
└── Template_MCQs.xlsx                # Bulk upload Excel template
```

---

## 🚀 Getting Started

### Prerequisites

| Tool | Version | Download |
|------|---------|----------|
| JDK | 17+ | https://adoptium.net |
| Maven | 3.8+ | https://maven.apache.org |
| Node.js | 18+ | https://nodejs.org |
| MySQL | 8.0+ | https://dev.mysql.com/downloads |

---

### 1️⃣ Clone the Repository

```bash
git clone https://github.com/Alok5445Sagar/SmartQuizHub.git
cd SmartQuizHub
```

---

### 2️⃣ Set Up the Database

Open MySQL and run:

```sql
CREATE DATABASE smartquizhub;
```

> Hibernate will auto-create all tables on first run. Seed data (stacks, topics, users) is inserted automatically via `data.sql`.

---

### 3️⃣ Configure the Backend

Open `backend/src/main/resources/application.properties` and update:

```properties
spring.datasource.username=root
spring.datasource.password=YOUR_MYSQL_PASSWORD
```

---

### 4️⃣ Run the Backend

```bash
cd backend
mvn spring-boot:run
```

✅ Backend starts at `http://localhost:8080`

---

### 5️⃣ Run the Frontend

Open a new terminal:

```bash
cd frontend
npm install
npm start
```

✅ Frontend starts at `http://localhost:3000`

---

### 6️⃣ Open the App

Navigate to **http://localhost:3000** and log in with the credentials below.

---

## 🔑 Demo Credentials

| Role | Enterprise ID | Password |
|------|--------------|----------|
| Admin | `admin.user` | `password123` |
| SME | `birendra.kumar.singh` | `password123` |
| SME | `gaurav.a.bhola` | `password123` |
| SME | `divya.madhanasekar` | `password123` |
| SME | `swati.avinash.nikam` | `password123` |
| SME | `indugu.hari.prasad` | `password123` |

---

## 📡 API Endpoints

### Auth
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/login` | Login and receive JWT token |

### Questions (SME + Admin)
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/questions/my` | Get my authored questions |
| POST | `/api/questions` | Create a new question |
| PUT | `/api/questions/{id}` | Update a question |
| GET | `/api/questions/pending-review` | Get questions pending my review |
| PUT | `/api/questions/{id}/review` | Approve or reject a question |
| POST | `/api/questions/bulk-upload` | Bulk upload via Excel |

### Admin Only
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/admin/question-bank` | Get all questions (paginated) |
| PUT | `/api/admin/questions/{id}/assign-reviewer` | Assign reviewer to a question |
| GET | `/api/admin/questions/{id}/eligible-reviewers` | Get eligible reviewers by stack |

### Master Data
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/master/stacks` | Get all technology stacks |
| GET | `/api/master/topics/{stackId}` | Get topics by stack |

---

## 📊 Excel Bulk Upload Format

Use the provided `Template_MCQs.xlsx` file. The sheet must follow this column order:

| Column | Field | Example | Required |
|--------|-------|---------|----------|
| A | Question Stem | What is Spring Boot? | ✅ |
| B | Option A | A framework | ✅ |
| C | Option B | A database | ✅ |
| D | Option C | A language | ✅ |
| E | Option D | A server | ✅ |
| F | Correct Answer | A | ✅ |
| G | Difficulty | Medium | ✅ |
| H | Stack ID | 1002 | ✅ |
| I | Topic ID | 1009 | ✅ |

> - **Correct Answer** must be `A`, `B`, `C`, or `D`
> - **Difficulty** must be `Easy`, `Medium`, or `Hard`
> - Stack IDs and Topic IDs are listed in the `Reference_Data` sheet of the template

---

## 🏗 Supported Technology Stacks

| Stack ID | Stack Name |
|----------|-----------|
| 1001 | Spring Cloud |
| 1002 | Spring Boot |
| 1003 | Spring Core |
| 1004 | Spring MVC & REST |
| 1005 | Spring ORM & Data JPA |
| 1006 | Core Java |

---

## 📄 License

This project is built for educational and hackathon purposes.

---

<p align="center">Built with ❤️ using Spring Boot + React + MySQL</p>
