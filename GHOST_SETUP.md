# Ghost CMS Setup Guide

## 🎉 Ghost is Running!

Your local Ghost CMS instance is now running at: **http://localhost:2368**

## Quick Start

### 1. Access Ghost Admin
Open your browser and go to: **http://localhost:2368/ghost**

You'll be prompted to create your admin account (first-time setup only).

### 2. Create Admin Account
- **Site Title**: IndicQuotes (or your preferred name)
- **Full Name**: Your name
- **Email**: Your email
- **Password**: Choose a secure password

### 3. Get Your Content API Key

After logging in:
1. Go to **Settings** (⚙️ icon in sidebar)
2. Click **Integrations**
3. Click **+ Add custom integration**
4. Name it: `IndicQuotes App`
5. Copy the **Content API Key**
6. Update your `.env.local` file with this key

## Managing Ghost

### Start Ghost
```bash
docker compose up -d
```

### Stop Ghost
```bash
docker compose down
```

### View Logs
```bash
docker compose logs -f ghost
```

### Restart Ghost
```bash
docker compose restart ghost
```

## Content Structure for Quotes

### Creating a Quote Post

1. **Title**: Short description or quote preview
2. **Content**: The actual quote text in native language
3. **Feature Image**: Upload the quote image (this is what displays in the app)
4. **Tags**: Add language and category tags
   - Language: `Telugu`, `Hindi`, `Tamil`, `English`, etc.
   - Category: `Motivation`, `Life`, `Love`, `Nature`, etc.
   - Emotion: `Joy`, `Peace`, `Hope`, etc.
5. **Author**: Assign to creator/author

### Recommended Tag Structure

**Languages:**
- Telugu
- Hindi
- Tamil
- Kannada
- Malayalam
- Bengali
- English

**Categories:**
- Motivation
- Life
- Love
- Nature
- Success
- Wisdom
- Peace

**Emotions:**
- Joy
- Hope
- Peace
- Gratitude
- Courage

## Data Location

All Ghost data is stored in: `./ghost-content/`

This includes:
- Database (SQLite)
- Uploaded images
- Themes
- Settings

**Important**: This folder is git-ignored to keep your repository clean.

## Next Steps

1. ✅ Access http://localhost:2368/ghost
2. ✅ Create your admin account
3. ✅ Get your Content API Key
4. ✅ Update `.env.local` with the API key
5. ✅ Create your first quote post
6. ✅ Test the integration in your React app

## Troubleshooting

### Ghost not starting?
```bash
docker compose down
docker compose up -d
docker compose logs -f ghost
```

### Reset Ghost completely?
```bash
docker compose down
rm -rf ghost-content
docker compose up -d
```

### Port 2368 already in use?
Edit `docker-compose.yml` and change the port mapping:
```yaml
ports:
  - "3001:2368"  # Use 3001 instead
```

Then update `VITE_GHOST_URL` in `.env.local` to `http://localhost:3001`
