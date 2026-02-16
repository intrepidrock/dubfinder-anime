# 🎌 DUBFINDER COMPLETE - ULTIMATE SETUP GUIDE
## Everything You Need to Browse Anime + Sort Dubbed Streams

This is the **COMPLETE, STEP-BY-STEP guide** with all files and instructions.

---

## 📥 WHAT YOU NEED TO DOWNLOAD

Download these **2 files**:

1. **dubfinder-complete.js** - The main add-on code
2. **package-complete.json** - Dependencies file

**That's it! Just 2 files.**

---

## 🎯 WHAT THIS ADDON DOES

✅ Browse anime catalogs:
   - 🔥 Popular Airing (trending now)
   - ⭐ All-Time Popular (classics)
   - 🆕 New Seasons (upcoming)

✅ Search for any anime

✅ Dubbed streams appear FIRST with 🔊 emoji

✅ Shows "⚠️ NO DUBS" warning when only subs available

✅ Works on phone, tablet, desktop, AND Chromecast

---

## 🚀 CHOOSE YOUR PATH

**PATH A**: Test locally (computer must stay on)
**PATH B**: Deploy to cloud (works 24/7) ⭐ RECOMMENDED

---

# PATH A: LOCAL SETUP (FOR TESTING)

## Step 1: Install Node.js

### Windows:
1. Go to https://nodejs.org/
2. Click the big green "Download Node.js (LTS)" button
3. Run the downloaded installer
4. Click "Next" through everything (keep defaults)
5. Click "Install"
6. **RESTART YOUR COMPUTER** (important!)

### Mac:
1. Go to https://nodejs.org/
2. Click "Download Node.js (LTS)"
3. Open the .pkg file
4. Follow the installer
5. **RESTART YOUR COMPUTER**

### Verify Installation:
1. Open Command Prompt (Windows) or Terminal (Mac)
   - **Windows**: Press Windows key + R, type `cmd`, press Enter
   - **Mac**: Cmd + Space, type "Terminal", press Enter
2. Type: `node --version`
3. Should see something like `v20.11.0`
4. If error, restart computer and try again

---

## Step 2: Create Folder and Add Files

1. **Create a folder**:
   - **Windows**: `C:\DubFinder`
   - **Mac**: `/Users/YourName/DubFinder`

2. **Download the 2 files** and put them in this folder:
   - `dubfinder-complete.js`
   - `package-complete.json`

3. **RENAME** `package-complete.json` to `package.json`
   - Right-click → Rename
   - Remove the `-complete` part
   - Final name: `package.json`

Your folder should now have:
- ✅ dubfinder-complete.js
- ✅ package.json

---

## Step 3: Install Dependencies

1. **Open Command Prompt/Terminal in your folder**:

   **Windows:**
   - Open the `C:\DubFinder` folder in File Explorer
   - Click in the address bar at top
   - Type `cmd` and press Enter

   **Mac:**
   - Open Terminal
   - Type: `cd /Users/YourName/DubFinder`
   - Press Enter

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. Wait for it to finish (you'll see progress)

4. You should see "added X packages"

---

## Step 4: Start the Add-on

1. In the same Command Prompt/Terminal, type:
   ```bash
   npm start
   ```

2. You should see:
   ```
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   🎌 DUBFINDER - COMPLETE ANIME ADD-ON
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   ✅ Running on port 7000
   📦 Install: http://127.0.0.1:7000/manifest.json
   ```

3. **KEEP THIS WINDOW OPEN!** Don't close it.

---

## Step 5: Install in Stremio

1. **Open Stremio** (desktop or web version)

2. **Click the puzzle piece icon** (🧩) in top right corner

3. **Scroll all the way down** to bottom

4. **Look for "Community Add-ons" section**

5. **Click in the URL input box** (or click the chain/link icon)

6. **Type EXACTLY**:
   ```
   http://127.0.0.1:7000/manifest.json
   ```

7. **Press Enter** or click "Install"

8. **You should see**: "DubFinder - Complete Anime" in your add-ons list

---

## Step 6: Test It!

### Test Catalogs:
1. In Stremio, go to **"Discover"** tab
2. Scroll down - you should see:
   - 🔥 Popular Airing
   - ⭐ All-Time Popular
   - 🆕 New Seasons
3. Click one!
4. Browse anime!

### Test Dubbed Sorting:
1. **Also install Torrentio** (for streams):
   - Add-ons → Community Add-ons
   - Add: `https://torrentio.strem.fun/manifest.json`

2. Click an anime from the catalogs
3. Click an episode
4. You should see:
   - ✅ "X DUBBED" banner (if dubs exist)
   - 🔊 emoji next to dubbed streams
   - Dubbed streams at the top!

---

## 💡 IMPORTANT FOR LOCAL SETUP:

**Every time you want to use this:**
1. Open Command Prompt/Terminal
2. Navigate to your folder: `cd C:\DubFinder`
3. Run: `npm start`
4. Keep the window open
5. Use Stremio

**If you close the terminal:**
- The add-on stops working
- Just run `npm start` again

---

# PATH B: CLOUD DEPLOYMENT (24/7) ⭐ RECOMMENDED

This makes it work **24/7 without your computer on** - perfect for Chromecast!

---

## Step 1: Create GitHub Account

1. Go to https://github.com
2. Click "Sign Up"
3. Create account (it's free)
4. Verify your email

---

## Step 2: Create Repository

1. **Log into GitHub**

2. **Click the "+" button** (top right)

3. **Click "New repository"**

4. **Fill in**:
   - Name: `dubfinder-anime` (or anything you want)
   - Description: "Anime add-on with dubbed sorting"
   - Make it **Public**
   - Check ✅ "Add a README file"

5. **Click "Create repository"**

---

## Step 3: Upload Files to GitHub

1. **You're now on your repository page**

2. **Click "Add file"** → **"Upload files"**

3. **Drag and drop** your 2 files:
   - `dubfinder-complete.js`
   - `package-complete.json`

4. **IMPORTANT**: In the GitHub upload page, **rename** `package-complete.json` to `package.json`
   - Click on the filename
   - Delete `-complete` from the name
   - Should be: `package.json`

5. **Scroll down** and click **"Commit changes"**

Your repository now has:
- ✅ dubfinder-complete.js
- ✅ package.json
- ✅ README.md

---

## Step 4: Sign Up for Render

1. Go to https://render.com

2. Click **"Get Started for Free"**

3. **Sign up with GitHub**:
   - Click the GitHub button
   - Authorize Render to access GitHub
   - Allow access to repositories

---

## Step 5: Deploy to Render

1. **Click "New +"** (top right in Render dashboard)

2. **Click "Web Service"**

3. **You'll see your GitHub repositories**

4. **Find your repository** (`dubfinder-anime`)

5. **Click "Connect"** next to it

---

## Step 6: Configure the Service

Fill in these settings:

1. **Name**: `dubfinder-anime` (or anything you want)

2. **Region**: Choose closest to you

3. **Branch**: `main` (should be auto-selected)

4. **Root Directory**: Leave **blank**

5. **Runtime**: `Node`

6. **Build Command**: 
   ```
   npm install
   ```

7. **Start Command**:
   ```
   npm start
   ```

8. **Instance Type**: `Free`

9. **Scroll down** and click **"Create Web Service"**

---

## Step 7: Wait for Deployment

1. **Render is now deploying** your add-on

2. You'll see **logs scrolling** (this is normal)

3. **Wait 2-5 minutes**

4. **Look for**:
   - Green dot and "Live" status at top
   - Your URL: `https://dubfinder-anime.onrender.com` (or similar)

5. **Copy your URL!**

---

## Step 8: Install in Stremio

1. **Open Stremio** (on ANY device - phone, tablet, desktop)

2. **Go to Add-ons** (🧩 puzzle piece)

3. **Scroll to bottom**

4. **Add Community Add-on**

5. **Paste your URL** + `/manifest.json`:
   ```
   https://your-addon-name.onrender.com/manifest.json
   ```
   Example:
   ```
   https://dubfinder-anime.onrender.com/manifest.json
   ```

6. **Click Install**

7. **Success!** Add-on is now installed

---

## Step 9: Test and Use!

### On Desktop/Mobile:
1. Go to **"Discover"** in Stremio
2. See the three catalogs:
   - 🔥 Popular Airing
   - ⭐ All-Time Popular
   - 🆕 New Seasons
3. Browse anime!

### With Chromecast:
1. Browse on your phone/tablet
2. Click an anime and episode
3. See dubbed streams first (🔊)
4. Select a stream
5. **Cast to Chromecast!**
6. It works! 🎉

---

## Step 10: ALSO Install Torrentio (IMPORTANT!)

For best results, also install Torrentio:

1. **In Stremio Add-ons**
2. **Add Community Add-on**
3. **Paste**:
   ```
   https://torrentio.strem.fun/manifest.json
   ```
4. **Install**

**Why?**
- DubFinder provides the **catalogs** (browse anime)
- Torrentio provides the **streams** (actual torrents)
- DubFinder **sorts** those streams (dubs first)
- Perfect combo!

---

# 📱 HOW TO USE

## Browsing Anime:

1. **Open Stremio**
2. **Go to "Discover"**
3. **Scroll down** - you'll see:
   ```
   🔥 Popular Airing
   ⭐ All-Time Popular  
   🆕 New Seasons
   ```
4. **Click any catalog**
5. **Browse anime posters**
6. **Click an anime** to see details and episodes

## Watching with Dubbed Streams:

1. **Click an episode**
2. **Look at the stream list**:
   ```
   ┌─────────────────────────────────┐
   │ ✅ 3 DUBBED                     │
   │ 3 dubbed versions available     │
   └─────────────────────────────────┘
   ━━━━━━━━━━━━━━
   🔊 = Dubbed | 📝 = Subbed
   
   🔊 📁 Torrent
      My Hero Academia [1080p][ENG DUB]
   
   🔊 📁 Torrent
      My Hero Academia Dual Audio [720p]
   
   📝 📁 Torrent
      [SubsPlease] My Hero Academia [1080p]
   ```

3. **Pick a dubbed stream** (🔊)
4. **Watch or cast to Chromecast!**

## Searching:

1. **Use Stremio's search bar**
2. **Type anime name**
3. **Results include this add-on's anime**
4. **Click to watch!**

---

# 🎯 RECOMMENDED SETUP

For the **BEST experience**:

1. ✅ **Deploy DubFinder to Render** (24/7 catalogs + sorting)
2. ✅ **Install Torrentio** (provides torrent streams)
3. ✅ **Both work together** perfectly!

**Result:**
- Browse popular anime ✅
- Dubbed streams first ✅
- Works on all devices ✅
- Works with Chromecast ✅
- Always available (24/7) ✅

---

# 🔧 TROUBLESHOOTING

## "No streams" when clicking episode
**Solution**: Install Torrentio add-on
```
https://torrentio.strem.fun/manifest.json
```

## Don't see catalogs in Discover
**Solutions**:
- Restart Stremio
- Check Add-ons list - should show "DubFinder - Complete Anime"
- Try reinstalling the add-on

## Deployment failed on Render
**Check**:
- Is `package.json` named exactly that? (not `package-complete.json`)
- Build command is `npm install`
- Start command is `npm start`
- Look at logs for specific errors

## Local setup: "npm is not recognized"
**Solution**: 
- Install Node.js from https://nodejs.org/
- Restart your computer
- Try again

## Streams aren't sorted
**Check**:
- Is Torrentio also installed?
- Are you clicking streams from THIS add-on's catalogs?
- Try a different anime to test

## Can't install on mobile
**Solution**:
- Make sure you deployed to Render (not local)
- Use the full URL with `/manifest.json` at the end
- Make sure URL starts with `https://`

---

# 📊 WHAT YOU'LL SEE

## In Stremio Discover:
```
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
DISCOVER

Netflix Originals...
Your Library...

🔥 Popular Airing
[Anime Poster] [Anime Poster] [Anime Poster]...

⭐ All-Time Popular
[Anime Poster] [Anime Poster] [Anime Poster]...

🆕 New Seasons
[Anime Poster] [Anime Poster] [Anime Poster]...
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
```

## When Clicking Episode:
```
✅ 3 DUBBED
3 dubbed versions available
━━━━━━━━━━━━━━
🔊 = Dubbed | 📝 = Subbed

🔊 [High quality dubbed torrent]
🔊 [Medium quality dubbed torrent]
📝 [Subbed torrent]
📝 [Subbed torrent]
```

## When No Dubs:
```
⚠️ NO DUBS
No dubbed versions found
━━━━━━━━━━━━━━
All streams are subtitled

📝 [Subbed torrent]
📝 [Subbed torrent]
```

---

# 🎉 FINAL CHECKLIST

Before you start watching:

- [ ] Node.js installed (for local) OR GitHub account created (for cloud)
- [ ] Downloaded 2 files: `dubfinder-complete.js` and `package-complete.json`
- [ ] Renamed `package-complete.json` to `package.json`
- [ ] Deployed to Render OR running locally
- [ ] Added to Stremio with correct URL
- [ ] Also installed Torrentio
- [ ] Can see 3 catalogs in Discover
- [ ] Tested with an anime episode
- [ ] Dubbed streams appear first!

---

# 🌟 YOU'RE DONE!

You now have:
- ✅ Netflix-style anime browsing
- ✅ Dubbed content prioritized
- ✅ Clear warnings when no dubs
- ✅ Works on all devices
- ✅ Chromecast compatible
- ✅ 24/7 availability (if deployed to Render)

**Enjoy your anime with dubbed streams first!** 🎌

---

# 📝 QUICK REFERENCE

## Local Setup:
```bash
cd C:\DubFinder
npm install
npm start
```
Install: `http://127.0.0.1:7000/manifest.json`

## Cloud Setup:
1. Upload to GitHub
2. Deploy on Render
3. Install: `https://your-addon.onrender.com/manifest.json`

## Also Install:
Torrentio: `https://torrentio.strem.fun/manifest.json`

---

**Need help?** Check the terminal/Render logs for error messages.

**Questions?** The most common issue is forgetting to rename `package-complete.json` to `package.json`!
