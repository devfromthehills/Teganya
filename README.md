# Teganya

**Teganya** is a personal finance and expense tracker built with React and Vite for tracking **RWF** balances across **MTN MoMo**, **Physical Cash**, and **Bank Accounts**, plus quick-fill **USSD shortcuts** and real **spending trends**.

![Teganya logo](public/teganya-logo.png)

## Features

- **Unified Balance Overview** — Live **Total Net Balance** broken down by MoMo Wallet, Physical Cash, and Bank Accounts, with editable current balances.
- **Expenses & Income Tracking** — Log money spent (`-`) or money received (income adds automatically with no `+` sign), filter transactions, and export CSV.
- **Analytics & Spending Trend** — Category budgets and real 7-day / 4-week spending bars computed from your transactions.
- **Clickable USSD Shortcuts** — Pick any pre-configured operator shortcut (MoMo Send, MoMo Pay, Airtime, EUCL Cashpower, Irembo, Bank-to-MoMo), fill in the fields, and copy, dial (`tel:`), or log the expense.
- **Smart Reminders** — Review and confirm or dismiss cash reminders.
- **Supabase Auth & Database (with local demo fallback)** — Each signed-in user sees only their own data protected by PostgreSQL Row Level Security (RLS). If `.env` isn't configured, the app runs in local demo mode using `localStorage`.

---

## Quick Start (Local Development)

1. **Install dependencies:**
   ```bash
   npm install
   ```
2. **Start the dev server:**
   ```bash
   npm run dev
   ```
3. Open **http://localhost:5173**.

Without a `.env` file, Teganya runs immediately in **local demo mode** (sample data saved in your browser's `localStorage`).

---

## Setting Up Supabase (Beginner's Guide)

Follow these steps to connect your own real database and user accounts. You don't need any backend coding!

### Step 1: Create a free Supabase project
1. Go to [supabase.com](https://supabase.com) and click **Start your project** (sign in with GitHub or email).
2. Click **New Project**.
3. Choose:
   - **Name:** e.g. `teganya`
   - **Database Password:** create a strong password and save it somewhere safe
   - **Region:** pick the region closest to you
4. Click **Create new project** and wait about 1–2 minutes for it to finish setting up.

### Step 2: Create the database tables
1. In the left sidebar of your Supabase project, click **SQL Editor**.
2. Click **New query**.
3. Open [`supabase/schema.sql`](supabase/schema.sql) from this repo, **copy the entire file**, and paste it into the SQL Editor.
4. Click **Run** (or press `Cmd/Ctrl + Enter`).
   - This creates the `profiles`, `transactions`, and `reminders` tables, Row Level Security (RLS) policies, automatic profile creation on signup, and the required `GRANT` permissions.
   - You should see **Success. No rows returned**.

### Step 3: Copy your Project URL and Public Key
1. In the left sidebar, click **Project Settings** (the gear icon at the bottom).
2. Open **API Keys** (or **API** in older dashboards).
3. Copy two values:
   - **Project URL** — looks like `https://abcdefghijkl.supabase.co`
   - **Public client key** — use **either**:
     - **Publishable key** (`sb_publishable_...`) on the new dashboard, **or**
     - **`anon` `public`** key (`eyJ...`) under the **Legacy anon, service_role API keys** tab.

> **Safety warning:** Never copy the **`service_role`** or **`secret`** key into your frontend `.env` file. Anything starting with `VITE_` is visible in the browser.

### Step 4: Add the keys to `.env`
1. In the root folder of this project, copy `.env.example` to a new file named `.env`:
   ```bash
   cp .env.example .env
   ```
2. Open `.env` and replace the placeholders with your real values:
   ```env
   VITE_SUPABASE_URL=https://your-project-ref.supabase.co
   VITE_SUPABASE_ANON_KEY=your-anon-or-publishable-key
   ```
3. Save the file. (`.env` is already listed in `.gitignore`, so it will **not** be pushed to GitHub.)

### Step 5: Restart the app and sign up
1. Stop `npm run dev` (press `Ctrl + C`) and start it again so Vite loads `.env`:
   ```bash
   npm run dev
   ```
2. Open **http://localhost:5173** — you will now see the **Sign in to Teganya** screen.
3. Click **Create one**, enter your email and password, and sign in.
   - *Tip:* If Supabase asks you to confirm your email and you just want to test quickly, go to **Authentication → Sign In / Providers → Email** in Supabase and temporarily toggle off **Confirm email** (remember to turn it back on for production).

### Common Beginner Errors & Fixes
- **Still seeing demo data instead of the login screen**
  Make sure your file is named `.env` (not `.env.txt` or `.env.example`), both keys start with `VITE_`, and you restarted `npm run dev`.
- **`Invalid API key` or login fails**
  Double-check there are no extra spaces or quotes around the values in `.env`, and that you copied the **Publishable / `anon` public** key (not `service_role`).

---

## Deploying to Strettch Cloud (Ubuntu + Nginx)

A small Ubuntu VM serving the built `dist/` folder with Nginx is the cheapest and simplest way to host Teganya on Strettch Cloud.

### 1. Install Nginx, Git, and Node.js 20
```bash
sudo apt update && sudo apt install -y nginx git curl
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt install -y nodejs
```

### 2. Clone the repo and configure `.env`
```bash
cd /var/www
sudo git clone https://github.com/devfromthehills/Teganya.git teganya
sudo chown -R $USER:$USER /var/www/teganya
cd /var/www/teganya
cp .env.example .env
nano .env   # add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY
```

### 3. Add swap and build the app
Small servers (512 MB RAM) need swap, or the build may crash. Run this once:
```bash
sudo fallocate -l 2G /swapfile
sudo chmod 600 /swapfile
sudo mkswap /swapfile
sudo swapon /swapfile
echo '/swapfile none swap sw 0 0' | sudo tee -a /etc/fstab
```

Then build:
```bash
npm ci
NODE_OPTIONS=--max-old-space-size=1536 npm run build
ls dist/index.html   # must exist before you continue
```

### 4. Configure Nginx
```bash
sudo tee /etc/nginx/sites-available/teganya > /dev/null <<'EOF'
server {
  listen 80;
  server_name _;

  root /var/www/teganya/dist;
  index index.html;

  gzip on;
  gzip_types text/plain text/css application/javascript application/json image/svg+xml;
  gzip_min_length 1024;

  location /assets/ {
    expires 1y;
    add_header Cache-Control "public, immutable";
    try_files $uri =404;
  }

  location / {
    try_files $uri $uri/ /index.html;
  }
}
EOF

sudo ln -sf /etc/nginx/sites-available/teganya /etc/nginx/sites-enabled/teganya
sudo rm -f /etc/nginx/sites-enabled/default
sudo nginx -t && sudo systemctl reload nginx
```

### 5. Allow HTTP/HTTPS (if `ufw` is enabled)
```bash
sudo ufw allow 'Nginx Full'
```

### 6. Optional — Enable HTTPS with a domain
Replace `server_name _;` in `/etc/nginx/sites-available/teganya` with your domain, then run:
```bash
sudo apt install -y certbot python3-certbot-nginx
sudo certbot --nginx -d yourdomain.com
```

Also add your server URL or domain under **Supabase → Authentication → URL Configuration → Site URL & Redirect URLs**.

### Updating the deployed app
Create the deploy command (once):
```bash
sudo tee /usr/local/bin/deploy-teganya > /dev/null <<'EOF'
#!/bin/bash
set -e
cd /var/www/teganya
git pull
npm ci
NODE_OPTIONS=--max-old-space-size=1536 npm run build
chmod -R a+rX dist
systemctl reload nginx
echo "Done! Site updated."
EOF
sudo chmod +x /usr/local/bin/deploy-teganya
```

After every push to GitHub, run this on the server:
```bash
sudo deploy-teganya
```

---

## Scripts

- `npm run dev` — Start Vite dev server on `http://localhost:5173`
- `npm run build` — Build production bundle into `dist/`
- `npm run preview` — Preview the production build locally
