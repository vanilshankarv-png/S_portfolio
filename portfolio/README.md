# Full Stack Web Developer Portfolio

**Built with React.js, Node.js, Express.js and MongoDB**

A personal portfolio website generated from one data file (`src/data.js`), with a working contact form that saves messages in MongoDB. This document describes the portfolio owner, the features, and exactly how to run it in VS Code.

---

## 1. About the portfolio owner

| Item | Details |
|---|---|
| Name | [Your Name] |
| Role | Aspiring Full Stack Web Developer |
| Location | Visakhapatnam, Andhra Pradesh, India |
| Languages spoken | English, Telugu, Hindi |
| Email | [your.email@example.com] |
| GitHub | [https://github.com/your-username] |
| LinkedIn | [https://linkedin.com/in/your-profile] |
| Job search | Internships and full-time opportunities |

### Professional summary

Aspiring Full Stack Web Developer with knowledge of frontend and backend technologies, passionate about building responsive, user-friendly and real-world web applications. Experienced with HTML, CSS, JavaScript, React.js, Node.js, Express.js and MongoDB.

Enjoys developing interactive user interfaces, creating REST APIs, managing databases, and integrating frontend and backend applications. Also exploring Artificial Intelligence and Generative AI to build smarter and more efficient applications.

A quick learner, problem solver and team player, eager to learn new technologies, work on challenging projects and contribute to innovative development teams.

---

## 2. Education

| Qualification | Institution | Board / University | Period | Result |
|---|---|---|---|---|
| B.Tech, Mechanical Engineering | Gayatri Vidya Parishad College of Engineering (Autonomous) | JNTUK | Aug 2019 – Aug 2023 | CGPA 6.77 |

---

## 3. Experience

### Cashier, DMart
Full-time · Visakhapatnam · Nov 2024 – Feb 2025

- Assisted customers with billing, cash transactions and payment processing.
- Operated POS billing systems and handled cash, card and UPI payments.
- Managed product scanning, invoice generation and daily cash reconciliation, with friendly customer service.
- Maintained accurate billing records and supported daily store operations.
- Coordinated with team members to ensure smooth checkout operations.

---

## 4. Skills

| Category | Skills |
|---|---|
| Languages | HTML, CSS, JavaScript |
| Frameworks and libraries | React.js |
| Backend | Node.js, Express.js, REST APIs |
| Database | MongoDB |
| Tools and platforms | VS Code, Git and GitHub, Postman |
| Exploring | Artificial Intelligence, Generative AI |
| Soft skills | Quick learner, problem solver, team player |

---

## 5. Certifications

| Certificate | Issuer | Date |
|---|---|---|
| Node.js (server.js) course completion | [Course provider] | [Month Year] |
| MongoDB course completion | [Course provider] | [Month Year] |
| Intermediate Merit Certificate | All India Tribal Welfare Employees Association | Aug 2019 |

## 6. Achievements

| Achievement | Event | Date |
|---|---|---|
| Hackathon participation | Aarohan Hackathon | Oct 2026 |

---

## 7. Required features

### 7.1 Frontend (React)

- [x] Sticky side navigation with links to every section
- [x] **About** section with introduction, summary and spoken languages
- [x] **Skills** section with interactive tabs (Frontend, Backend, Tools, Exploring)
- [x] **Projects** section generated from a list (empty-state message until you add projects)
- [x] **Experience** section (DMart cashier role with responsibilities)
- [x] **Education** section (B.Tech, CGPA)
- [x] **Certifications** section (Node.js course, MongoDB course, Intermediate Merit Certificate)
- [x] **Achievements** section (Aarohan Hackathon)
- [x] **Contact** section with a validated form and success and error messages
- [x] Light and dark theme, following the system setting with a manual switch
- [x] Responsive layout for desktop, tablet and phone
- [x] Keyboard-friendly focus styles and semantic HTML
- [x] All content edited in one file: `src/data.js`

### 7.2 Backend (Node.js and Express)

- [x] `POST /api/contact` saves a message
- [x] `GET /api/messages` lists messages, protected by an admin key
- [x] `GET /api/health` reports server and database status
- [x] Input validation with a Mongoose schema
- [x] CORS limited to your frontend address
- [x] Secrets stored in a `.env` file, never in the code

### 7.3 Database (MongoDB)

- [x] `messages` collection with name, email, message and timestamps
- [x] Works with local MongoDB or MongoDB Atlas

### 7.4 Optional features to add later

- [ ] Downloadable resume (PDF) button in the sidebar
- [ ] Project screenshots and live-demo links in each project card
- [ ] Email notification when someone sends a message
- [ ] Rate limiting on the contact route
- [ ] Admin page to read messages
- [ ] Blog or learning notes section
- [ ] An AI feature, such as a chatbot that answers questions about your profile using an LLM API (keep the API key on the server)
- [ ] Automated tests with Jest and Supertest

---

## 8. Tech stack

| Layer | Technology |
|---|---|
| Frontend | React 18, Vite, CSS (variables, Grid, Flexbox) |
| Backend | Node.js, Express 4, CORS, dotenv |
| Database | MongoDB with Mongoose |
| Tools | VS Code, Git, GitHub, Postman |
| Hosting (suggested) | Netlify or Vercel, Render, MongoDB Atlas |

---

## 9. Before you start

Install these once:

1. **Node.js 18 or newer** from https://nodejs.org. Check with `node -v`.
2. **VS Code** from https://code.visualstudio.com.
3. **MongoDB**, either:
   - MongoDB Community Server on your computer, with the URI `mongodb://127.0.0.1:27017/portfolio`, or
   - a free MongoDB Atlas cluster, using its connection string.
4. **Postman** (optional) to test the API.

---

## 10. Folder structure

```
portfolio/
  index.html
  package.json            frontend dependencies and scripts
  vite.config.js          dev server and /api proxy
  README.md               this document
  src/
    main.jsx              app entry point
    App.jsx               page layout and sections
    data.js               YOUR CONTENT: edit this file
    styles.css            themes and responsive layout
    components/
      Skills.jsx          skill tabs
      ContactForm.jsx     form that calls the API
  server/
    package.json          backend dependencies and scripts
    server.js             Express API and Mongoose model
    .env.example          copy to .env
```

---

## 11. Run it in VS Code

1. Open VS Code and choose **File > Open Folder**, then select the `portfolio` folder.
2. Open a terminal with **Terminal > New Terminal**.

**Terminal 1: backend**

```
cd server
npm install
```

Create the environment file:

- Windows: `copy .env.example .env`
- Mac or Linux: `cp .env.example .env`

Open `server/.env`, set `MONGO_URI`, and replace `ADMIN_KEY` with a long random text. Then start the server:

```
npm run dev
```

You should see `MongoDB connected` and `API running on http://localhost:5000`.

**Terminal 2: frontend** (click the + button in the terminal panel)

```
npm install
npm run dev
```

Open http://localhost:5173 in your browser.

---

## 12. Put your own details in the portfolio

All details from Sections 1 to 6 are already in `src/data.js`. You only need to replace the `[bracketed]` values:

| Placeholder | Where |
|---|---|
| `[Your Name]` | `profile.name` |
| `[your.email@example.com]` | `profile.email` |
| `[https://github.com/your-username]` | `profile.github` |
| `[https://linkedin.com/in/your-profile]` | `profile.linkedin` |
| `[Course provider]` and `[Month Year]` | the two course entries in `certifications` |

To add a project, put an entry in the `projects` list. The file contains a commented example. Save the file and the page updates instantly.

Only list certificates you really hold. If a certificate has an online link, paste it into its `link` field and the title becomes clickable.

---

## 13. How it works

1. The visitor fills in the contact form (`ContactForm.jsx`).
2. React sends `POST /api/contact`. During development Vite forwards `/api` to `http://localhost:5000`.
3. Express (`server.js`) validates the body with the Mongoose schema.
4. Mongoose saves one document in the `messages` collection.
5. The API returns JSON, and React shows a success or error message.

---

## 14. API reference

| Method | Route | Purpose | Auth |
|---|---|---|---|
| GET | `/api/health` | Check the server and database | None |
| POST | `/api/contact` | Save a contact message | None |
| GET | `/api/messages` | List saved messages | Header `x-admin-key` |

**Test in Postman**

- `POST http://localhost:5000/api/contact` with a JSON body containing `name`, `email` and `message`. Expect status 201.
- `GET http://localhost:5000/api/messages` with the header `x-admin-key` set to your `ADMIN_KEY`. Expect your saved messages.

You can also see the data in MongoDB Compass, database `portfolio`, collection `messages`.

---

## 15. Build and deploy

```
npm run build
```

This creates the `dist` folder for the frontend.

| Part | Where (free tiers) | Settings |
|---|---|---|
| Frontend | Netlify or Vercel | Build command `npm run build`, output folder `dist`, environment variable `VITE_API_URL` set to your backend URL |
| Backend | Render | Root folder `server`, start command `npm start`, environment variables from `.env`, and `CLIENT_ORIGIN` set to your frontend URL |
| Database | MongoDB Atlas | Allow the host’s IP addresses and use the Atlas URI as `MONGO_URI` |

Free backends can go to sleep. Open the site a few minutes before an interview.

---

## 16. Troubleshooting

| Problem | Fix |
|---|---|
| `MongoDB connection failed` | Start MongoDB, or check the Atlas URI, password and IP access list |
| Form says the server is not reachable | Start the backend in Terminal 1 and check port 5000 |
| CORS error in production | Set `CLIENT_ORIGIN` to the exact frontend URL without a trailing slash |
| `npm` not recognised | Install Node.js and restart VS Code |
| Port already in use | Change `PORT` in `.env` and the proxy target in `vite.config.js` |

---

## 17. Interview talking points

- **Why this stack?** JavaScript across the frontend, backend and database queries.
- **Validation happens twice:** in the browser (required fields) and on the server (Mongoose schema).
- **Security basics:** secrets stay in `.env`, the admin route needs a key, and CORS allows only your frontend.
- **Link to your courses:** this project applies the Node.js (`server.js`) and MongoDB course material in a real app.
- **Career story:** mechanical engineering taught structured problem solving, and the DMart role built accuracy, teamwork and customer handling.
- **Next improvements:** rate limiting, email notifications, tests, and an admin page.

---

## 18. Final checklist

- [ ] Replaced every `[bracketed]` value in `src/data.js`
- [ ] Added at least two real projects with links
- [ ] Added certificate providers, dates and links
- [ ] Contact form saves a message in MongoDB
- [ ] Pushed to GitHub (`.gitignore` already hides `.env` and `node_modules`)
- [ ] Deployed the frontend and backend and tested the live form
