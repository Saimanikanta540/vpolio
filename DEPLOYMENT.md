# Deployment Instructions (Vercel)

To deploy this portfolio website to Vercel, follow these steps:

### 1. Push to GitHub
First, initialize a git repository and push your code to GitHub.
```bash
git init
git add .
git commit -m "Initial commit: Varshitha Portfolio"
# Create a repository on GitHub and link it
git remote add origin https://github.com/your-username/your-repo-name.git
git branch -M main
git push -u origin main
```

### 2. Connect to Vercel
1. Go to [vercel.com](https://vercel.com) and log in with your GitHub account.
2. Click **"New Project"**.
3. Import your repository from GitHub.
4. Vercel should automatically detect **Vite** as the framework.
5. Leave the build settings as default:
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
   - **Install Command:** `npm install`
6. Click **"Deploy"**.

### 3. Done!
Your site will be live at `https://your-repo-name.vercel.app`.

---

## Local Development
To run the project locally:
1. `npm install`
2. `npm run dev`
3. Open `http://localhost:5173`
