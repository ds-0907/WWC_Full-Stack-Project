# WWC Full-Stack Project

A full-stack web application built with React frontend and Spring Boot backend for event management.

## 🚀 Tech Stack

**Frontend:**
- React 18
- Vite
- Tailwind CSS
- Axios

**Backend:**
- Spring Boot 3
- Spring Security
- Spring Data JPA
- H2 Database (in-memory)
- Maven

## 📁 Project Structure

```
WWC_Full-Stack-Project/
├── Frontend/                 # React application
│   ├── src/
│   │   ├── App.jsx          # Main component
│   │   ├── api.js           # API calls
│   │   └── main.jsx         # Entry point
│   └── package.json
├── Backend/                  # Spring Boot application
│   └── demo/
│       ├── src/main/java/com/example/demo/
│       │   ├── controller/   # REST controllers
│       │   ├── model/        # Entity classes
│       │   ├── repository/   # Data repositories
│       │   ├── service/      # Business logic
│       │   └── config/       # Configuration
│       └── pom.xml
└── README.md
```

## 🛠️ Installation & Setup

### Prerequisites
- Node.js (v16+)
- Java 17+
- Maven 3.6+

### Backend Setup
```bash
cd Backend/demo
mvn clean install
mvn spring-boot:run
```
Backend runs on: http://localhost:8080

### Frontend Setup
```bash
cd Frontend
npm install
npm run dev
```
Frontend runs on: http://localhost:5173

## 🔧 API Endpoints

- `GET /api/events` - Get all events
- `POST /api/events` - Create new event
- `PUT /api/events/{id}` - Update event
- `DELETE /api/events/{id}` - Delete event

## 🎯 Features

- Event CRUD operations
- Responsive UI with Tailwind CSS
- REST API with Spring Boot
- Cross-origin resource sharing (CORS) enabled
- In-memory H2 database

## 🚀 Usage

1. Start the backend server
2. Start the frontend development server
3. Open http://localhost:5173 in your browser
4. Create, view, update, and delete events

## 👨‍💻 Author

**ds-0907**
- GitHub: [@ds-0907](https://github.com/ds-0907)
- Email: official.devansh09@gmail.com

## 📄 License

This project is open source and available under the [MIT License](LICENSE).