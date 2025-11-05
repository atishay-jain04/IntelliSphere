# 📘 Intelligent Study Companion – Product Requirements Document (PRD)

## 🧠 Project Overview

### **Project Name:**  
**IntelliSphere** – Your AI-powered personal study companion.

### **Goal:**  
To develop an intelligent learning assistant that helps students by generating **personalized learning paths**, **summarizing complex topics**, and **creating practice questions**. The system adapts to individual learning needs and enhances study efficiency.

---

## 🚀 Problem Statement

Students often struggle with:
- Overwhelming course materials.  
- Unstructured learning and lack of personalized guidance.  
- Inefficient revision and practice mechanisms.

**IntelliSphere** solves this by providing:
- AI-driven personalized learning paths.  
- Topic summaries and practice question generation.  
- Adaptive learning based on progress and interaction.  

---

## 🎯 Objectives

1. Simplify the learning process through structured AI-curated study plans.  
2. Allow users to upload course material (PDF, text, notes) for personalized content generation.  
3. Generate practice questions and summaries for each module.  
4. Track user progress and adapt difficulty levels dynamically.  
5. Provide an alternative mode where AI generates learning paths without uploads (based on selected subjects).  

---

## 🏗️ Project Phases

### **Phase 1 – Frontend Prototype (Local Database)**
**Goal:** Build the core user experience using static/local data.

- **Tech Stack:** Next.js, Tailwind CSS, TypeScript, LocalStorage.
- **Features:**
  - User dashboard UI.
  - Input for topics or subjects.
  - AI-based (mocked) learning path generator.
  - Summarization and question generation (mock data).
  - Local progress tracking (via LocalStorage/IndexedDB).
- **Deliverables:**
  - Fully functional UI prototype.
  - Static mock data integration for testing user flow.
  - Clean and responsive design.

---

### **Phase 2 – Backend Integration (Appwrite)**
**Goal:** Replace local storage with real backend services.

- **Tech Stack:** Appwrite (Database, Auth, Storage)
- **Features:**
  - User authentication and profile management.
  - Persistent database for user progress and materials.
  - File upload (PDF/Text) with Appwrite Storage.
  - Backend API integration for fetching/generating data.
- **Deliverables:**
  - Secure login/signup.
  - Cloud database integration.
  - Real progress saving and retrieval.

---

### **Phase 3 – AI Integration (Gemini API)**
**Goal:** Connect Gemini AI for real content generation.

- **Tech Stack:** Gemini AI API, Appwrite Functions
- **Features:**
  - Summarization of uploaded content.
  - Personalized learning path generation.
  - Question and quiz creation.
  - Adaptive learning suggestions.
- **Deliverables:**
  - API integration for dynamic content.
  - Fine-tuned prompts for optimal learning output.
  - Intelligent feedback mechanism based on user activity.

---

### **Phase 4 – Adaptive Learning & Analytics**
**Goal:** Implement real-time progress tracking and AI feedback.

- **Features:**
  - User performance analytics dashboard.
  - AI-driven recommendations for next steps.
  - Difficulty level adjustment based on results.
  - Visual progress graphs and insights.
- **Deliverables:**
  - Fully adaptive learning experience.
  - Insights dashboard for user progress.
  - Integration of AI feedback loops.

---

### **Phase 5 – Deployment & Optimization**
**Goal:** Make the platform production-ready.

- **Tech Stack:** Vercel (Frontend), Appwrite Cloud (Backend)
- **Features:**
  - Full deployment and testing.
  - UI/UX polish and performance optimization.
  - Error tracking and logging setup.
- **Deliverables:**
  - Publicly accessible application.
  - Final bug fixes and performance tuning.

---

## 🧩 Core Features Summary

| Feature | Description | Phase |
|----------|--------------|-------|
| Learning Path Generator | AI-generated study roadmap | 1, 3 |
| Topic Summarization | Condensed topic insights | 3 |
| Question Generation | Practice questions from material | 3 |
| User Progress Tracking | Monitors learning journey | 1, 2, 4 |
| File Upload | PDF/Text upload for personalized paths | 2 |
| Adaptive Learning | Adjusts difficulty based on performance | 4 |
| Analytics Dashboard | Displays insights and performance | 4 |

---

## 🧰 Tech Stack Overview

| Component | Technology |
|------------|-------------|
| Frontend | Next.js, TypeScript, Tailwind CSS |
| Backend | Appwrite (Database, Auth, Storage, Functions) |
| AI Integration | Gemini API |
| Deployment | Vercel |
| Data Persistence (Phase 1) | LocalStorage / IndexedDB |

---

## 🧑‍💻 User Roles

### **Student**
- Register/Login
- Upload or select study material
- Receive AI-generated summaries and questions
- View learning paths and track progress

### **Admin (Future Scope)**
- Manage AI prompt templates
- Monitor analytics usage
- Moderate uploaded content

---

## 📈 Success Metrics

| Metric | Target |
|---------|---------|
| Average Study Efficiency | +40% improvement |
| Content Summarization Accuracy | ≥ 85% relevance |
| User Retention (7 days) | ≥ 70% |
| Average Time on App | ≥ 15 mins per session |

---

## 🧩 Example User Flow

1. **Login/Register** → 2. **Select/Add Course** → 3. **Get AI Study Path**  
4. **View Summaries & Questions** → 5. **Track Progress** → 6. **Adaptive Recommendations**


## 📦 Deliverables Summary

- [x] Functional UI prototype  
- [x] Backend integration with Appwrite  
- [x] Gemini AI content generation  
- [x] Adaptive learning + analytics  
- [ ] Final deployment  


