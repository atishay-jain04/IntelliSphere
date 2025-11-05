# 📋 Manual Steps Required - Phase 3

## What You MUST Do Manually

### 🔑 1. Get Gemini API Key (REQUIRED)

**Time**: 2 minutes  
**Cost**: Free (1,500 requests/day)

**Steps**:
1. Go to: https://ai.google.dev/
2. Sign in with your Google account
3. Click "Get API Key" button
4. Click "Create API Key" 
5. Copy the generated key (starts with `AIza...`)

**Why Manual?**: Requires your personal Google account authentication

---

### ⚙️ 2. Configure Environment Variable (REQUIRED)

**Time**: 30 seconds

**Add this to your `.env` file**:
```env
NEXT_PUBLIC_GEMINI_API_KEY=your_actual_api_key_here
```

**Full `.env` example**:
```env
# Appwrite (from Phase 2)
NEXT_PUBLIC_APPWRITE_ENDPOINT=https://cloud.appwrite.io/v1
NEXT_PUBLIC_APPWRITE_PROJECT_ID=your_project_id
NEXT_PUBLIC_APPWRITE_DATABASE_ID=your_database_id
NEXT_PUBLIC_APPWRITE_COLLECTION_LEARNING_PATHS_ID=your_collection_id
NEXT_PUBLIC_APPWRITE_COLLECTION_USER_PROGRESS_ID=your_progress_collection_id
NEXT_PUBLIC_APPWRITE_BUCKET_ID=your_bucket_id

# Gemini AI (Phase 3 - NEW!)
NEXT_PUBLIC_GEMINI_API_KEY=AIzaSy...your_key_here
```

**Why Manual?**: Security - API keys should never be committed to code

---

### 🧪 3. Test the Implementation (REQUIRED)

**Time**: 5 minutes

**Test Checklist**:
- [ ] Restart dev server: `npm run dev`
- [ ] Test topic generation: Enter "Python Programming"
- [ ] Test module content: Click a module, wait for AI
- [ ] Test file upload: Upload a `.txt` file with content
- [ ] Verify loading states appear correctly
- [ ] Check that content saves (refresh and reopen module)

**Why Manual?**: Need to verify everything works in your environment

---

## What's ALREADY Done (No Action Needed)

✅ **Gemini SDK Installed**: `@google/generative-ai` package added  
✅ **AI Service Created**: `src/lib/aiService.ts` with all functions  
✅ **File Processor Built**: `src/lib/fileProcessor.ts` for uploads  
✅ **Components Updated**: FileUpload and page.tsx integrated  
✅ **Environment Template**: `.env.example` updated  
✅ **Loading States**: UI feedback for AI operations  
✅ **Error Handling**: User-friendly error messages  
✅ **Database Integration**: Content saves automatically  

---

## Optional Manual Steps

### 📝 Create Test Content File (Optional but Recommended)

**Time**: 2 minutes

Create `test-content.txt` with sample educational content:

```
Introduction to Machine Learning

Machine learning is a subset of artificial intelligence that enables 
systems to learn and improve from experience without being explicitly programmed.

Types of Machine Learning:
1. Supervised Learning - Learning from labeled data
2. Unsupervised Learning - Finding patterns in unlabeled data
3. Reinforcement Learning - Learning through trial and error

Key Algorithms:
- Linear Regression
- Decision Trees
- Neural Networks
- K-Means Clustering

Applications:
- Image recognition
- Natural language processing
- Recommendation systems
- Autonomous vehicles
```

Upload this to test file processing!

---

### 🔍 Monitor API Usage (Optional)

**Check your API quota**:
1. Visit: https://ai.google.dev/
2. Go to your project
3. View usage metrics
4. Monitor remaining requests

**Free Tier Limits**:
- 15 requests per minute
- 1,500 requests per day
- Perfect for development!

---

### 🐛 Enable Debug Mode (Optional)

**See detailed logs in browser console**:
1. Open browser DevTools (F12)
2. Go to Console tab
3. Errors and AI responses logged there

---

## Summary

### Must Do Manually:
1. ✅ Get Gemini API key from https://ai.google.dev/
2. ✅ Add key to `.env` file
3. ✅ Test the implementation

### Already Automated:
- ✅ All code implementation
- ✅ Package installation
- ✅ Component updates
- ✅ Database integration

---

## Time Estimate

Total manual work: **~7 minutes**
- Get API key: 2 min
- Configure .env: 30 sec
- Restart server: 30 sec
- Test features: 4 min

---

## Need Help?

- **API Key Issues**: https://ai.google.dev/
- **Environment Setup**: See `.env.example`
- **Full Documentation**: Read `PHASE3_IMPLEMENTATION.md`
- **Quick Start**: Read `PHASE3_QUICK_START.md`

---

**That's it! Only 3 manual steps and you're done! 🎉**
