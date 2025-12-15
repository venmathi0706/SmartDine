

 🍽️ SmartDine – AI-Powered Food Discovery Assistant

SmartDine is an **AI-driven food recommendation web application** designed for **college students and young professionals** who struggle to decide *what to eat and where*.
The system understands **natural language food cravings** and recommends nearby restaurants using **intelligent rule-based AI logic** backed by a **MySQL database**.

---

 🚀 Features

* 🔍 **Conversational Food Search**
  Ask naturally:
  *“something cheesy but cheap”*, *“comfort food after a long day”*

* 🤖 **AI-Based Recommendations**
  User intent is extracted from text and matched against restaurant attributes.

* 🎲 **Surprise Me Feature**
  Get a random restaurant suggestion directly from the database.

* 🗂️ **Restaurant Directory**
  Browse all restaurants with filters:

  * Cuisine
  * Price range
  * Search by name, dish, or tag

* 🛢️ **Database-Driven System**
  No static data — all restaurant data is fetched from **MySQL** via backend APIs.

---

## 🧠 Where AI Is Used in SmartDine

SmartDine uses **rule-based AI logic** to simulate human-like recommendation behavior:

1. **Natural Language Processing (Basic NLP)**

   * User input is analyzed for keywords such as:

     * `cheap`, `budget`
     * `cheesy`, `spicy`
     * `comfort`, `late-night`

2. **Intent-to-Query Mapping**

   * Extracted keywords are dynamically converted into SQL conditions.

3. **Context Awareness**

   * Time-based logic (morning → breakfast, late night → snacks)

4. **Smart Ranking**

   * Results are ranked using:

     * Restaurant rating
     * Review count

> This approach qualifies as **AI-based recommendation logic** commonly accepted in academic and internship-level projects.

---

## 🏗️ System Architecture

![Image](https://www.researchgate.net/publication/371131312/figure/fig1/AS%3A11431281162578042%401685370097903/The-frontend-backend-and-database-of-a-web-based-application.jpg?utm_source=chatgpt.com)

![Image](https://bezkoder.com/wp-content/uploads/2020/03/react-node-express-mysql-crud-example-architecture.png?utm_source=chatgpt.com)

![Image](https://www.spaceo.ca/_next/image/?q=75\&url=https%3A%2F%2Fwp.spaceo.ca%2Fwp-content%2Fuploads%2F2024%2F08%2FArchitecture-of-Full-Stack-Web-Application.jpg\&w=3840\&utm_source=chatgpt.com)

### Architecture Flow (Explanation)

```
User
 ↓
React Frontend (Chat UI / Filters)
 ↓
Express.js Backend (AI Logic)
 ↓
MySQL Database (Restaurants Data)
```

### Components

#### 🖥️ Frontend (React + TypeScript)

* ChatInterface – conversational UI
* RestaurantDirectory – filter & browse
* RestaurantCard – restaurant display
* TailwindCSS + shadcn/ui for styling

#### ⚙️ Backend (Node.js + Express)

* `/recommend` – AI-powered recommendation API
* `/restaurants` – fetch all restaurants
* `/surprise` – random restaurant picker
* Rule-based AI logic + SQL generation

#### 🛢️ Database (MySQL)

* Stores restaurant details:

  * cuisine, price, tags, moods
  * rating, reviews, opening hours
* Acts as the **single source of truth**

---

## 🛠️ Tech Stack

| Layer      | Technology                      |
| ---------- | ------------------------------- |
| Frontend   | React, TypeScript, Tailwind CSS |
| Backend    | Node.js, Express.js             |
| Database   | MySQL                           |
| AI Logic   | Rule-based NLP + SQL mapping    |
| UI Library | shadcn/ui                       |
| Icons      | lucide-react                    |

---

## 📂 Project Structure

```
SmartDine/
│
├── backend/
│   ├── index.js
│   ├── db.js
│   └── .env
│
├── frontend/
│   ├── components/
│   │   ├── ChatInterface.tsx
│   │   ├── RestaurantCard.tsx
│   │   └── RestaurantDirectory.tsx
│   ├── types/
│   │   └── restaurant.ts
│   └── pages/
│       └── index.tsx
```

---

## ▶️ How to Run the Project

### Backend

```bash
cd backend
npm install
npm start
```

### Frontend

```bash
cd frontend
npm install
npm run dev
```

---

## 📌 Future Enhancements

* 🔮 ML-based recommendation model
* 📍 Location-based distance calculation
* 👤 User profiles & preferences
* ⭐ Collaborative filtering
* 🌐 Deployment (AWS / Render / Vercel)

---

## 🎓 Academic Relevance

This project demonstrates:

* Full-stack development
* Database integration
* AI-based decision logic
* Real-world problem solving
* Clean separation of concerns

> Ideal for **college projects, internships, and portfolio showcases**.

---

