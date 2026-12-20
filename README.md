<div align="center">
  <h1>Onyx Reflections: Full-Stack Web Application</h1>
  <a href="https://onyx-reflections.onrender.com/"><img src="https://img.shields.io/badge/Live_App-Onyx_Reflections-46E3B7?style=for-the-badge&logo=render&logoColor=333333" alt="Live App on Render" /></a>
</div>

<br />

<div align="center">
  <img src="https://img.shields.io/badge/React-61DBFB?style=for-the-badge&logo=react&logoColor=333333" alt="React" />
  <img src="https://img.shields.io/badge/JavaScript-F0DB4F?style=for-the-badge&logo=javascript&logoColor=333333" alt="JavaScript" />
  <img src="https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white" alt="Vite" />
  <img src="https://img.shields.io/badge/React_Router-CA4245?style=for-the-badge&logo=reactrouter&logoColor=white" alt="React Router" />
  <img src="https://img.shields.io/badge/Axios-5A29E4?style=for-the-badge&logo=axios&logoColor=white" alt="Axios" />
</div>

<div align="center">
  <img src="https://img.shields.io/badge/CSS-rebeccapurple?style=for-the-badge&logo=css&logoColor=white" alt="CSS" />
  <img src="https://img.shields.io/badge/Google_Fonts-EA4335?style=for-the-badge&logo=googlefonts&logoColor=white" alt="Google Fonts" />
  <img src="https://img.shields.io/badge/ESLint-4B32C3?style=for-the-badge&logo=eslint&logoColor=white" alt="ESLint" />
</div>

<div align="center">
  <img src="https://img.shields.io/badge/Spring_Boot-6DB33F?style=for-the-badge&logo=springboot&logoColor=white" alt="Spring Boot" />
  <img src="https://img.shields.io/badge/Maven-C71A36?style=for-the-badge&logo=apachemaven&logoColor=white" alt="Maven" />
  <img src="https://img.shields.io/badge/Java-ED8B00?style=for-the-badge" alt="Java" />
  <img src="https://img.shields.io/badge/MySQL-00758F?style=for-the-badge" alt="MySQL" />
  <img src="https://img.shields.io/badge/Hibernate-59666C?style=for-the-badge&logo=hibernate&logoColor=white" alt="Hibernate" />
  <img src="https://img.shields.io/badge/Spring_Security-6DB33F?style=for-the-badge&logo=springsecurity&logoColor=white" alt="Spring Security" />
</div>

<div align="center">
  <img src="https://img.shields.io/badge/Render-46E3B7?style=for-the-badge&logo=render&logoColor=333333" alt="Render" />
  <img src="https://img.shields.io/badge/TiDB_Cloud-E30C34?style=for-the-badge&logo=tidb&logoColor=white" alt="TiDB Cloud" />
</div>

---

<div align="center">
    <a href="#about">About</a> •
    <a href="#features">Features</a> •
    <a href="#visuals">Key Visuals</a> •
    <a href="#tech">Tech Stack</a> •
    <a href="#installation">Installation</a> •
    <a href="#database">Database</a> •
    <a href="#api">API</a> •
    <a href="#future">Future Features</a>
</div>

---

<a name="about"></a>
## 💡 About the Project

This is a **full-stack project** that I built as my Unit 2 capstone for LaunchCode. **Onyx Reflections** is a mindful journaling and mood-tracking web application designed to make daily reflection feel approachable instead of overwhelming. Rather than starting every session with a blank page, users check in with their current headspace across five mood states and choose a reflection depth that fits their energy—whether that is a quick mood-only log, four guided prompts, or open free writing. The front end is built with modern React functional components and hooks, while user authentication and data persistence are handled by a Java Spring Boot REST API and a MySQL relational database. You can view the live deployed application at [onyx-reflections.onrender.com](https://onyx-reflections.onrender.com/), hosted on Render with a cloud-hosted TiDB MySQL-compatible database.

---

<a name="features"></a>
## 🎨 Features

- **Account Registration & Sign-In:** Users can create an account, log in, and manage their profile details, password, and account settings.
- **Mood Check-In:** Users log their current energy and headspace (*Depleted & Overwhelmed* through *Energized & Strong*).
- **Flexible Reflection Styles:** Supports free writing, mood-based guided prompts, or a quick mood-only check-in.
- **Interactive Mood Calendar:** Color-codes each logged date by mood on a monthly calendar and lets users click any day to view, edit, or delete past entries (based on subscription status).
- **Prompt Shuffling:** Subscribed members can cycle through 20 prompt sets per mood (400 prompts total) while keeping their saved questions intact when editing later.
- **Theme & Font Personalization:** Users can customize the app's color theme and font in Settings.
- **Contact Form:** Logged-in users can submit feedback or inquiries through the Contact Us page.
- **Responsive Design:** Functional across desktop, tablet, and mobile devices.

---

<a name="visuals"></a>
## 📸 Key Visuals

### Wireframes w/Site Map

<details>
  <summary>Click here to toggle view of wireframes.</summary><br />
  <em>Click on link to view in Figma.</em><br />
  <a href="https://www.figma.com/design/EXpPelps0mtzlMRMcdLGEh/Wireframes-Kit---Free-wireframing-for-Websites--Apps-and-SaaS-UI-UX--Community-?node-id=3118-5508&t=pX7QJvK6dBA2CTw1-1">View Onyx Reflections Wireframes in Figma</a>
</details>

### Preview of UI

> Click on any of the items below to expand or collapse them.

<details open>
    <summary>Home, Login & Registration Pages</summary>
    <img src="preview/login-page.png" alt="Screenshot of Login Page view" width="600px" />
    <img src="preview/create-account-page.png" alt="Screenshot of Create Account Page view" width="600px" />
</details>

<details>
    <summary>Mood Check-In & Reflection Style Pages</summary>
    <img src="preview/mood-page.png" alt="Screenshot of Mood Check-In Page view" width="600px" />
    <img src="preview/depth-page.png" alt="Screenshot of Reflection Style Page view" width="600px" />
</details>

<details>
    <summary>Journal Entry & Calendar Pages</summary>
    <img src="preview/journal-entry-page.png" alt="Screenshot of Journal Entry Page view" width="600px" />
    <img src="preview/calendar-page.png" alt="Screenshot of Calendar Page view" width="600px" />
</details>

<details>
    <summary>Settings & Personalization Pages</summary>
    <img src="preview/settings-page.png" alt="Screenshot of Settings Page view" width="600px" />
</details>

---

<a name="tech"></a>
## 🛠️ Tech Stack

This full-stack project leverages a modern, decoupled MVC architecture with multiple integrated dependencies.

### Front End

| Technology | Description |
|       ---: | :---        |
| ![JavaScript](https://img.shields.io/badge/JavaScript-F0DB4F?style=for-the-badge&logo=javascript&logoColor=323330) | Core programming language, native to all browsers for dynamic user experience |
| ![React](https://img.shields.io/badge/React-61DBFB?style=for-the-badge&logo=react&logoColor=20232A) | Efficient, interactive UI through component-based architecture and a virtual DOM |
| ![React Router](https://img.shields.io/badge/React_Router-CA4245?style=for-the-badge&logo=reactrouter&logoColor=white) | Declarative, component-based navigation and routing |
| ![Axios](https://img.shields.io/badge/Axios-5A29E4?style=for-the-badge&logo=axios&logoColor=white) | Promise-based HTTP client for making API requests from the browser |
| ![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white) | Quick cold start and near-instantaneous Hot Module Replacement (HMR) |
| ![CSS](https://img.shields.io/badge/CSS-rebeccapurple?style=for-the-badge&logo=css&logoColor=white) | Styling, layout, responsiveness, and accessibility improvements |
| ![Google Fonts](https://img.shields.io/badge/Google_Fonts-EA4335?style=for-the-badge&logo=googlefonts&logoColor=white) | A vast library of open-source fonts, making high-quality typography easily accessible across the web |
| ![ESLint](https://img.shields.io/badge/ESLint-4B32C3?style=for-the-badge&logo=eslint&logoColor=white) | Higher code quality and maintainability due to identification of potential errors & anti-patterns |

### Back End & Database
| Technology | Description |
|       ---: | :---        |
| ![Java](https://img.shields.io/badge/Java-ED8B00?style=for-the-badge) | Core programming language for robust and scalable web applications |
| ![SpringBoot](https://img.shields.io/badge/SpringBoot-6DB33F?style=for-the-badge&logo=springboot&logoColor=white) | Rapid creation of standalone application with a RESTful API |
| ![Maven](https://img.shields.io/badge/Maven-C71A36?style=for-the-badge&logo=apachemaven&logoColor=white) | Comprehensive, convention-over-configuration approach that simplifies dependency management |
| ![Hibernate](https://img.shields.io/badge/Hibernate-59666C?style=for-the-badge&logo=hibernate&logoColor=white) | Object-Relational Mapping (ORM) tool for database interactions |
| ![MySQL](https://img.shields.io/badge/MySQL-00758F?style=for-the-badge) | Relational database with structured data storage |
| ![Spring Security](https://img.shields.io/badge/Spring_Security-6DB33F?style=for-the-badge&logo=springsecurity&logoColor=white) | Out-of-the-box user authentication and authorization using JWT (JSON Web Tokens) |

### Deployment & Cloud
| Technology | Description |
|       ---: | :---        |
| ![Render](https://img.shields.io/badge/Render-46E3B7?style=for-the-badge&logo=render&logoColor=333333) | Cloud hosting platform for deploying the React front end and Spring Boot REST API |
| ![TiDB Cloud](https://img.shields.io/badge/TiDB_Cloud-E30C34?style=for-the-badge&logo=tidb&logoColor=white) | Serverless, MySQL-compatible cloud database for production data persistence |

---

<a name="installation"></a>
## 🚀 Prerequisites & Installation

> [!NOTE]
> To run this project locally, you will need the following installed:
> - Node.js (LTS version)
> - npm or yarn
> - Java Development Kit (JDK) 21
> - MySQL Server (version 8.0+)

---

### Back End Setup (Java/Spring Boot/MySQL)

1.  **Clone the repository:** In the terminal, navigate to the directory where you want the project to live, then execute the following commands:
    ```shell
    git clone https://github.com/Quimeka/software-dev-course-unit2-saunders-quimeka.git  # or your link, if forked
    cd software-dev-course-unit2-saunders-quimeka/java-spring-boot-back-end-app
    ```

1.  **Configure secrets for database and JWTs:** Create a new MySQL database named `onyx_reflections_db`, then create an `.env` file at the project root directory (`java-spring-boot-back-end-app`): 
    ```properties
    # Location of your local database server
    DB_HOST=localhost
    DB_PORT=3306
    
    # Database name
    DB_NAME=onyx_reflections_db
    
    # Credentials
    DB_USER=root
    DB_PASS=[your_password]
    
    # Auth
    JWT_SECRET=[your_jwt_secret]
    ```

1.  **Run the Java/Spring Boot application:** If you do not have the application loaded in an IDE such as IntelliJ, go to the terminal and navigate to the root directory of the backend project. Then execute the following command to build and run the application (Hibernate will automatically create the tables): 
    ```shell
    mvn spring-boot:run
    ```
    
    🟢 The API should now be running on `http://localhost:8080/api`.

1.  **Register a user account:** You can create an account directly through the front-end registration page once it is running, or use a tool such as Postman to make a `POST` request to `http://localhost:8080/api/users/register` with a JSON body structured as follows:
    ```json
    {
        "firstName": "Jane",
        "lastName": "Doe",
        "email": "jane@doe.com",
        "password": "Password123"
    }
    ```

> [!WARNING]
> If you get an `UnsupportedClassVersionError`, you may need to set your `JAVA_HOME` environment variable to point to a Java 21 JDK installation. If you are running the application from an IDE (like IntelliJ or VS Code), you will also need to ensure the project's SDK and language level settings within the IDE are configured to use a Java 21 JDK.

---

### Front End Setup (React/Vite)

1.  **Navigate to the front end project directory:** 
    ```shell
    cd ../react-front-end-app
    ```

1.  **Configure the API base URL:** Create an `.env` file at the root directory of the front end project so it points to your local back end:
    ```properties
    VITE_API_BASE_URL=http://localhost:8080/api
    ```

1.  **Install dependencies:** 
    ```shell
    npm install
    # or 
    # yarn install
    ```

1.  **Run the React/Vite application:** 
    ```shell
    npm run dev
    # or
    # yarn dev
    ```
    
    🟢 The frontend application will start and can be found in a browser, typically at `http://localhost:5173`.

---

<a name="database"></a>
## 🗄️ Database Structure (ERD)

This project utilizes a MySQL database structured around four core entities, managed by Hibernate with the following relationships:

1.  **User** ↔️ **JournalEntry**: One-to-Many
2.  **User** ↔️ **Subscription**: One-to-One
3.  **User** ↔️ **ContactMessages**: One-to-Many

### Entity Relationship Diagram (ERD)
<details open>
  <summary>Click here to toggle view of ERD</summary><br />
  <em>Click on link to view in Figma.</em><br />
  <a href="https://www.figma.com/board/gmdfJmIcMQv2Fi3aLScWg9/ERD--Onyx-Reflections?node-id=0-1">View Onyx Reflections ERD in Figma</a>
  <!-- Optional: <img src="preview/erd.png" alt="Entity Relationship Diagram" /> -->
</details>

---

<a name="api"></a>
## ⚙️ API Endpoints

The following RESTful endpoints manage authentication, journal entries, user profiles, subscriptions, and contact inquiries. **Note:** All endpoints except registration, login, and contact submissions require a valid JWT in the `Authorization` header.

### Authentication 🔐

| HTTP Method | Endpoint | Description | Access |
| :--- | :--- | :--- | :--- |
| 🟡 `POST` | `/api/users/register` | Register a new user account | 🌎 Public |
| 🟡 `POST` | `/api/users/login` | Authenticate credentials and receive a JWT | 🌎 Public |
| 🟡 `POST` | `/api/users/logout` | Invalidate the current session | 🔒 Authenticated |
| 🟡 `POST` | `/api/users/validate-token` | Validate an existing JWT | 🔒 Authenticated |

### Journal Entries 📓

| HTTP Method | Endpoint | Description | Access |
| :--- | :--- | :--- | :--- |
| 🟢 `GET` | `/api/journalEntry` | Retrieve all journal entries for the logged-in user | 🔒 Authenticated |
| 🟢 `GET` | `/api/journalEntry/details/:id` | Retrieve a single journal entry by ID | 🔒 Authenticated |
| 🟢 `GET` | `/api/journalEntry/date/:date` | Retrieve journal entries for a specific date | 🔒 Authenticated |
| 🟡 `POST` | `/api/journalEntry/add` | Create a new mood check-in or journal entry | 🔒 Authenticated |
| 🔵 `PUT` | `/api/journalEntry/update/:id` | Update an existing journal entry | 🔒 Authenticated |
| 🔴 `DELETE` | `/api/journalEntry/delete/:id` | Delete a journal entry by ID | 🔒 Authenticated |

### User & Account Management 👤

| HTTP Method | Endpoint | Description | Access |
| :--- | :--- | :--- | :--- |
| 🟢 `GET` | `/api/users/details/:id` | Retrieve user profile details by ID | 🔒 Authenticated |
| 🟢 `GET` | `/api/users/email/:email` | Retrieve user profile details, theme, and font preferences by email | 🔒 Authenticated |
| 🔵 `PUT` | `/api/users/update/:id` | Update user account details | 🔒 Authenticated |
| 🔵 `PUT` | `/api/users/password/:id` | Update user account password | 🔒 Authenticated |
| 🔵 `PUT` | `/api/users/appearance/:id` | Update user theme and font preferences | 🔒 Authenticated |
| 🔴 `DELETE` | `/api/users/delete/:id` | Delete a user account | 🔒 Authenticated |

### Subscription & Contact 💳

| HTTP Method | Endpoint | Description | Access |
| :--- | :--- | :--- | :--- |
| 🟢 `GET` | `/api/subscription` | Check the user's current subscription status | 🔒 Authenticated |
| 🔵 `PUT` | `/api/subscription/update` | Activate or update subscription status | 🔒 Authenticated |
| 🔵 `PUT` | `/api/subscription/cancel` | Cancel active subscription status | 🔒 Authenticated |
| 🟡 `POST` | `/api/contactMessage/add` | Submit a contact message or inquiry | 🌎 Public |

---

<a name="future"></a>
## 🔮 Future Features

Several features have been scoped out for future development to expand the application's functionality.

### Current Limitations
- **Free-Tier "Cold-Start" Latency:** Because the backend API is hosted on Render's free tier, the initial request after a period of inactivity may take up to 60 seconds while the server spins back up.
- **Simulated Subscription Toggle:** Users can turn their subscription status on and off in the database, but real payment processing has not yet been integrated.

### Future Features
- **Rich Text Formatting:** Add formatting controls (bold, italics, lists) to the journal entry editor.
- **Search & Filtering:** Allow users to search past entries by keyword or filter calendar entries by mood.
- **Mood Trends & Export:** Add simple charts to visualize mood patterns over time and allow users to export their entries.

---

## 🧑‍💻 Designer & Author

Quimeka N. Saunders - [@Quimeka](https://github.com/Quimeka) - [LinkedIn](https://www.linkedin.com/in/quimeka-saunders/)
