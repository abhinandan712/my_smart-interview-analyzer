# 🚀 QUICK START GUIDE

## Step 1: Get OpenAI API Key
1. Go to https://platform.openai.com/api-keys
2. Sign in or create an account
3. Click "Create new secret key"
4. Copy the key (starts with sk-...)

## Step 2: Setup Backend
1. Open `backend\.env.example`
2. Copy it and rename to `backend\.env`
3. Replace `your_openai_api_key_here` with your actual API key

## Step 3: Start the Application

### Option A: Start Everything at Once (Recommended)
Double-click `start-all.bat` - This will open 2 windows:
- Backend server (Flask) on http://localhost:5000
- Frontend server (React) on http://localhost:3000

### Option B: Start Manually
1. Double-click `start-backend.bat` (wait for it to start)
2. Double-click `start-frontend.bat`

## Step 4: Use the App
1. Open your browser
2. Go to http://localhost:3000
3. Answer interview questions and get AI feedback!

## Troubleshooting

### "ERR_CONNECTION_REFUSED"
- Make sure both servers are running (check the command windows)
- Backend should show: "Running on http://127.0.0.1:5000"
- Frontend should show: "Local: http://localhost:3000"

### "OpenAI API Error"
- Check that your API key is correct in `backend\.env`
- Make sure you have credits in your OpenAI account

### Port Already in Use
- Close any other applications using ports 3000 or 5000
- Or change the ports in the config files

## Need Help?
Check the main README.md for detailed instructions.
