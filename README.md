# Claude CCAR-F Mock Exam Academy

Production-ready static web examination portal for **Claude Certified Architect – Foundations (CCAR-F)** built with HTML5, CSS3, and Vanilla JavaScript (ES6+ Modules).

## Quick Start (Local Development Server)
Because the app uses native ES Modules (`<script type="module">`) and `fetch()` for JSON question banks, serve it over HTTP rather than opening `file://`:

```bash
python3 -m http.server 8080
```
Then open `http://localhost:8080/index.html`.

## Netlify Deployment
1. **Manual Drag-and-Drop**: Drag the entire `ccarf-mock-exam/` folder into Netlify Drop (`app.netlify.com/drop`).
2. **GitHub CI/CD**: Push this folder to GitHub, select **Import an existing project** in Netlify, set **Publish directory** to `.` with no build command, and deploy.
