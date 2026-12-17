# Savesify (`savesify.com`)

Savesify is a self-hosted Next.js (App Router) + Redis web tool for saving **public** Instagram posts (Video, Reels, Photo & Carousel, public Stories & Highlights, and Profile Pictures) that the user owns or has explicit permission to archive.

By default, the site runs in **Demo Preview Mode** (`ENABLE_LIVE_LOOKUP=false`) behind a pluggable `MediaProvider` interface (`lib/providers/media-provider.ts`). It never stores downloaded media files, never uses Instagram logins or cookies, and enforces a permanent rightsholder removal blocklist.

---

## Quick Start (Local Development or Local Docker)

### Option A: Run with Docker Compose

1. Copy the example environment file:
   ```bash
   cp .env.example .env
   ```
2. For local testing over HTTP/localhost, set `SITE_DOMAIN="localhost"` in `.env`.
3. Start Redis, the Next.js app, and Caddy:
   ```bash
   docker compose up -d --build
   ```
4. Open `http://localhost` (or `https://localhost` accepting the local Caddy dev certificate).

### Option B: Run with Node.js directly

```bash
npm install
npm run dev
```

Open `http://localhost:3000`. Without Redis running, Savesify automatically uses a safe in-memory fallback for rate limiting and short-lived metadata caching.

---

## Step-by-Step Deployment on a Fresh Ubuntu 24.04 VPS

Follow these exact commands in order on a fresh Ubuntu 24.04 LTS server.

### 1. Log in as `root` and create a non-root sudo user

```bash
adduser deployer
usermod -aG sudo deployer
mkdir -p /home/deployer/.ssh
cp ~/.ssh/authorized_keys /home/deployer/.ssh/authorized_keys
chown -R deployer:deployer /home/deployer/.ssh
chmod 700 /home/deployer/.ssh
chmod 600 /home/deployer/.ssh/authorized_keys
```

Test logging in as `deployer` in a **new** terminal window before disabling root SSH login:

```bash
ssh deployer@YOUR_SERVER_IP
```

Once confirmed, harden SSH on the server:

```bash
sudo tee /etc/ssh/sshd_config.d/99-hardening.conf > /dev/null <<'EOF'
PermitRootLogin no
PasswordAuthentication no
PubkeyAuthentication yes
EOF
sudo systemctl restart ssh
```

### 2. Configure the UFW firewall

Allow only SSH (22), HTTP (80), and HTTPS (443):

```bash
sudo ufw default deny incoming
sudo ufw default allow outgoing
sudo ufw allow 22/tcp
sudo ufw allow 80/tcp
sudo ufw allow 443/tcp
sudo ufw allow 443/udp
sudo ufw --force enable
sudo ufw status verbose
```

### 3. Install and enable Fail2ban

```bash
sudo apt-get update
sudo apt-get install -y fail2ban
sudo tee /etc/fail2ban/jail.local > /dev/null <<'EOF'
[sshd]
enabled = true
port = ssh
maxretry = 5
bantime = 1h
findtime = 10m
EOF
sudo systemctl enable --now fail2ban
sudo fail2ban-client status sshd
```

### 4. Enable automatic security updates

```bash
sudo apt-get install -y unattended-upgrades
sudo dpkg-reconfigure -f noninteractive unattended-upgrades
```

### 5. Install Docker Engine & Docker Compose plugin

```bash
sudo apt-get install -y ca-certificates curl gnupg
sudo install -m 0755 -d /etc/apt/keyrings
curl -fsSL https://download.docker.com/linux/ubuntu/gpg | sudo gpg --dearmor -o /etc/apt/keyrings/docker.gpg
sudo chmod a+r /etc/apt/keyrings/docker.gpg

echo \
  "deb [arch=$(dpkg --print-architecture) signed-by=/etc/apt/keyrings/docker.gpg] https://download.docker.com/linux/ubuntu \
  $(. /etc/os-release && echo "$VERSION_CODENAME") stable" | \
  sudo tee /etc/apt/sources.list.d/docker.list > /dev/null

sudo apt-get update
sudo apt-get install -y docker-ce docker-ce-cli containerd.io docker-buildx-plugin docker-compose-plugin
sudo usermod -aG docker deployer
newgrp docker
```

### 6. Point DNS & launch Savesify in `/opt/savesify`

1. Point your domain's `A` record (`savesify.com` and optionally `www`) to `YOUR_SERVER_IP`.
2. Clone your repository and configure `.env`:

```bash
sudo mkdir -p /opt/savesify
sudo chown deployer:deployer /opt/savesify
git clone https://github.com/YOUR_ORG/savesify.git /opt/savesify
cd /opt/savesify
cp .env.example .env
nano .env
```

Update these values in `.env`:
- `NEXT_PUBLIC_SITE_URL="https://savesify.com"`
- `APP_URL="https://savesify.com"`
- `SITE_DOMAIN="savesify.com"`
- `ACME_EMAIL="you@savesify.com"`

3. Build and start all containers:

```bash
docker compose up -d --build
docker compose ps
```

Verify health:

```bash
curl -fsS https://savesify.com/api/health
```

### 7. Configure GitHub Actions Auto-Deploy

In your GitHub repository go to **Settings → Secrets and variables → Actions** and add:
- `VPS_HOST`: Your server IP or domain
- `VPS_USER`: `deployer`
- `VPS_SSH_KEY`: Private SSH key whose public half is in `/home/deployer/.ssh/authorized_keys`
- `VPS_PORT`: `22`

Every push to `main` will now lint, build, and deploy automatically via `.github/workflows/deploy.yml`.

### 8. Automated Daily Backups

Savesify stores zero user media files. The only persistent state is the rightsholder removal blocklist (`blocklist_data`) and Redis AOF state (`redis_data`). Back them up daily at 03:15 UTC:

```bash
sudo mkdir -p /opt/backups
sudo chown deployer:deployer /opt/backups

cat <<'EOF' > /opt/savesify/backup.sh
#!/usr/bin/env bash
set -euo pipefail
STAMP="$(date -u +%Y%m%d)"
OUT="/opt/backups/savesify-${STAMP}.tar.gz"
docker compose -f /opt/savesify/docker-compose.yml exec -T redis redis-cli BGSAVE >/dev/null
sleep 2
docker run --rm \
  -v savesify_blocklist_data:/data/blocklist:ro \
  -v savesify_redis_data:/data/redis:ro \
  -v /opt/backups:/backup \
  alpine tar -czf "/backup/savesify-${STAMP}.tar.gz" /data/blocklist /data/redis
find /opt/backups -name 'savesify-*.tar.gz' -mtime +14 -delete
EOF

chmod +x /opt/savesify/backup.sh
(crontab -l 2>/dev/null; echo "15 3 * * * /opt/savesify/backup.sh >> /opt/backups/backup.log 2>&1") | crontab -
```

---

## Extending the `MediaProvider` Contract

All media lookups go through `lib/providers/media-provider.ts`:

- `StubDemoMediaProvider` (active by default when `ENABLE_LIVE_LOOKUP=false`) returns clearly labeled demo previews and tests refusal paths (`PRIVATE`, `LOGIN`, `DELETED`, `BLOCKED` markers).
- To integrate an authorized public-only data provider, implement the `MediaProvider` interface while honoring all rules documented in `lib/providers/media-provider.ts` (public links only, no logins/cookies/proxies, strict refusal mapping, zero media storage).
