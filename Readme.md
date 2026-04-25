# 💸 Expense Tracker — Full-Stack Web App

> A full-stack **Expense Tracker** application built with **React** (frontend) and **Django** (backend REST API). Users can sign up, log in, and manage their daily expenses with full CRUD support, date-range filtering, and password management.

---

## 🖥️ Tech Stack

| Layer       | Technology                          |
|-------------|-------------------------------------|
| Frontend    | React 18, React Router DOM, Fetch API |
| Styling     | Inline styles, CSS animations       |
| Backend     | Django 5.x, Django REST (custom views) |
| Database    | SQLite (default) · PostgreSQL (optional) |
| CORS        | django-cors-headers                 |
| Toasts / UX | react-toastify, Font Awesome icons  |

---

## 📁 Folder Structure

```
expenserep/
├── backend/                    # Django project root
│   ├── backend/                # Django settings, URLs, WSGI
│   │   ├── settings.py
│   │   ├── urls.py
│   │   └── wsgi.py
│   ├── expense/                # Main Django app
│   │   ├── migrations/
│   │   ├── models.py           # UserDetail, Expense models
│   │   ├── views.py            # API view functions
│   │   ├── urls.py             # App-level URL routing
│   │   └── admin.py
│   ├── db.sqlite3              # SQLite database (auto-generated)
│   └── manage.py
│
├── frontend/                   # React project root
│   ├── public/
│   └── src/
│       ├── components/
│       │   ├── Signup.js       # User registration form
│       │   ├── Login.js        # User login form
│       │   ├── ManageExpense.js
│       │   └── ExpenseReport.js
│       ├── styles/
│       │   └── GlobalStyles.js
│       ├── App.js              # Route definitions
│       ├── index.js
│       └── index.css
│
├── requirements.txt            # Python dependencies
└── README.md
```

---

## ⚙️ Installation & Setup

### Prerequisites

Make sure you have the following installed:
- **Python 3.10+** → [python.org](https://python.org)
- **Node.js 18+** → [nodejs.org](https://nodejs.org)
- **pip** (comes with Python)
- **Git** → [git-scm.com](https://git-scm.com)

---

### 1. Clone the Repository

```bash
git clone https://github.com/your-username/expenserep.git
cd expenserep
```

---

### 2. Backend Setup (Django)

```bash
# Navigate to the backend folder
cd backend

# Create and activate a virtual environment
python -m venv venv

# On Windows:
venv\Scripts\activate

# On macOS/Linux:
source venv/bin/activate

# Install all Python dependencies
pip install -r ../requirements.txt

# Apply database migrations
python manage.py migrate

# (Optional) Create a Django admin superuser
python manage.py createsuperuser

# Start the Django development server
python manage.py runserver
```

> The backend API will be available at: **`http://127.0.0.1:8000/`**

---

### 3. Frontend Setup (React)

Open a **new terminal window**, then:

```bash
# Navigate to the frontend folder
cd frontend

# Install Node dependencies
npm install

# Start the React development server
npm start
```

> The frontend will be available at: **`http://localhost:3000/`**

---

## 🔐 Environment Variables

Currently the project uses Django's default `settings.py`. For production or PostgreSQL, create a `.env` file inside the `backend/` folder:

```env
# backend/.env
SECRET_KEY=your-very-secret-key-here
DEBUG=True

# Optional PostgreSQL settings (leave blank to use SQLite)
DB_NAME=expense_db
DB_USER=postgres
DB_PASSWORD=yourpassword
DB_HOST=localhost
DB_PORT=5432
```

Then update `settings.py` to read from `.env` using `python-dotenv`:

```python
# backend/backend/settings.py
from dotenv import load_dotenv
import os

load_dotenv()

SECRET_KEY = os.getenv('SECRET_KEY', 'fallback-dev-key')
DEBUG = os.getenv('DEBUG', 'True') == 'True'
```

> ⚠️ **Never commit your `.env` file to Git.** Add it to `.gitignore`.

---

## 🌐 API Endpoints

Base URL: `http://127.0.0.1:8000/api/`

| Method | Endpoint                                 | Description                      | Auth Required |
|--------|------------------------------------------|----------------------------------|---------------|
| POST   | `/api/signup`                            | Register a new user              | ❌ No         |
| POST   | `/api/login`                             | Log in and get user info         | ❌ No         |
| POST   | `/api/add_expense`                       | Add a new expense                | ✅ Yes        |
| GET    | `/api/manage_expense/<user_id>/`         | Get all expenses for a user      | ✅ Yes        |
| PUT    | `/api/update_expense/<expense_id>/`      | Update an existing expense       | ✅ Yes        |
| DELETE | `/api/delete_expense/<expense_id>/`      | Delete an expense                | ✅ Yes        |
| GET    | `/api/search_expense/<user_id>/`         | Filter expenses by date range    | ✅ Yes        |
| POST   | `/api/change_password/<user_id>/`        | Change user password             | ✅ Yes        |

### Example Request — Signup

```http
POST http://127.0.0.1:8000/api/signup
Content-Type: application/json

{
  "FullName": "John Doe",
  "Email": "john@example.com",
  "Password": "secure123"
}
```

### Example Response

```json
{
  "status": "success",
  "message": "User registered successfully"
}
```

---

## 🚀 How to Run the Full Project

Follow these steps in order:

1. **Terminal 1 — Start Django backend:**
   ```bash
   cd backend
   venv\Scripts\activate      # Windows
   python manage.py runserver
   ```

2. **Terminal 2 — Start React frontend:**
   ```bash
   cd frontend
   npm start
   ```

3. Open your browser and visit **`http://localhost:3000`**

4. Register a new account via the **Signup** page, then log in.

---

## 📸 Screenshots

> _Screenshots will be added once the UI is finalized._

| Page           | Preview |
|----------------|---------|
| Signup Page    | _(coming soon)_ |
| Login Page     | _(coming soon)_ |
| Expense Dashboard | _(coming soon)_ |
| Expense Report | _(coming soon)_ |

---

## 🔮 Future Improvements

- [ ] **JWT Authentication** — Replace session-based auth with `djangorestframework-simplejwt` for stateless, token-based login. Each request includes a signed `Bearer` token in the `Authorization` header.
- [ ] **PostgreSQL** — Switch from SQLite to PostgreSQL for production-grade data persistence.
- [ ] **Django REST Framework** — Migrate custom JSON views to DRF Serializers and ViewSets for cleaner, more maintainable code.
- [ ] **Expense Categories** — Add category tags (Food, Transport, Bills, etc.) with pie-chart visualisation.
- [ ] **Export to CSV/PDF** — Let users download their expense reports.
- [ ] **Dark/Light Mode Toggle** — Persist theme preference in localStorage.
- [ ] **Unit & Integration Tests** — Add `pytest-django` on the backend and `React Testing Library` on the frontend.

### 🌍 Deployment Tips

| Service        | Use For        | Notes |
|----------------|----------------|-------|
| **Render**     | Django backend | Free tier available; set `ALLOWED_HOSTS`, configure PostgreSQL add-on |
| **Railway**    | Django + DB    | One-click PostgreSQL provisioning |
| **Vercel**     | React frontend | Automatic CI/CD from GitHub; set `REACT_APP_API_URL` env var |
| **Netlify**    | React frontend | Drag-and-drop or GitHub deploy; add `_redirects` for React Router |

> 💡 **Tip:** Set `REACT_APP_API_URL=https://your-backend.onrender.com` in Vercel/Netlify and replace the hardcoded `http://127.0.0.1:8000` URL in your React fetch calls.

---

## 👤 Author

**Suhas M**
- GitHub: [suhasm-goo](https://github.com/suhasm-goo)
- LinkedIn: https://www.linkedin.com/in/suhas-m-508a362bb?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app
- Email: suhasm1403@gmail.com

---

## 📄 License

This project is licensed under the [MIT License](LICENSE).

---
## Contibuters are :
- Rithesh R M
- Tanish H R
- Venkatesh M 

<p align="center">Made with ❤️ using React & Django</p>
"# Expense_Tracker" 
