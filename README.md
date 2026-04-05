# 📊 Finance Dashboard UI

A simple and interactive finance dashboard built with **React, HTML, CSS, and JavaScript**.  
This project was created as part of a **Frontend Developer Internship Assignment** to demonstrate UI design, component structuring, and state management.

---

## 🚀 Features

### 1. Dashboard Overview
- Summary cards: **Total Balance, Income, Expenses**
- Time-based visualization (balance trend placeholder)
- Categorical visualization (spending breakdown placeholder)

### 2. Transactions Section
- List of transactions with:
  - Date
  - Amount
  - Category
  - Type (Income/Expense)
- Basic filtering by category
- Role-based add transaction form (Admin only)

### 3. Role-Based UI
- **Viewer**: Can only see data
- **Admin**: Can add transactions
- Role switcher dropdown to toggle between roles

### 4. Insights Section
- Highest spending category
- Total transactions
- Simple observations from data

### 5. State Management
- Managed with **React Hooks (useState)**
- Handles:
  - Transactions
  - Filters
  - Selected role

---

## 🛠️ Tech Stack
- **React** (Frontend framework)
- **CSS** (Styling)
- **JavaScript (ES6+)**
- **Mock Data** (Static dataset for transactions)

---

## 📂 Project Structure
finance-dashboard/
├── public/
│   └── index.html
├── src/
│   ├── App.js
│   ├── components/
│   │   ├── Dashboard.js
│   │   ├── Transactions.js
│   │   ├── Insights.js
│   │   └── RoleSwitcher.js
│   ├── data.js
│   ├── index.css
│   └── index.js
└── package.json