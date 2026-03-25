# 🚀 NextFlow AI – Visual Workflow Builder

## 📌 Project Overview

NextFlow AI is a **visual AI workflow builder** where users can create and run AI workflows by connecting different nodes.

It allows users to:

* Input data
* Pass data between nodes
* Run AI processing
* View results visually

---

## 🧠 Features

* 🔹 Drag & drop workflow canvas
* 🔹 Connect nodes visually
* 🔹 Text input node
* 🔹 LLM (AI) processing node
* 🔹 Output display node
* 🔹 Real-time data flow between nodes
* 🔹 AI response using Google Gemini API

---

## 🏗️ Tech Stack

* **Frontend:** Next.js (React), React Flow, Tailwind CSS
* **Backend:** Next.js API Routes
* **AI Integration:** Google Gemini API
* **Authentication:** Clerk
* **Deployment:** Vercel

---

## 🔄 How It Works

### Step-by-step flow:

1. User types input in **Text Node**
2. Connect nodes:

   ```
   Text Node → LLM Node → Output Node
   ```
3. Data flows through connections
4. Click **Run** on LLM Node
5. Request goes to backend API
6. Backend calls **Gemini AI**
7. AI returns response
8. Output is displayed in:

   * LLM Node
   * Output Node

---

## 🔌 API Details

### Endpoint:

```
/api/gemini
```

### File:

```
src/app/api/gemini/route.ts
```

### Request:

```json
{
  "prompt": "the blue sky"
}
```

### Process:

* Receives prompt
* Sends to Gemini using `generateContent`
* Gets AI response

### Response:

```json
{
  "result": "AI generated text..."
}
```

---

## 🤖 AI Used

* Google Gemini API (for generating text responses)

---

## 🔐 Environment Variables

Create a `.env.local` file and add:

```
GEMINI_API_KEY=your_api_key
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=your_key
CLERK_SECRET_KEY=your_key
```

---

## ▶️ Running Locally

```bash
npm install
npm run dev
```

Open:

```
http://localhost:3000/workflow
```

---

## 🌐 Deployment

* Deployed on **Vercel**
* Environment variables configured in Vercel dashboard

---

## 🎯 Summary

This project demonstrates how to:

* Build a visual workflow system
* Connect frontend with backend APIs
* Integrate AI into applications
* Manage data flow between components

---

## 🙌 Author

Aditi

---

## 📹 Demo

https://drive.google.com/file/d/1kU4KLNdq76_4IOuZ7vt452qC7Z-iCBdW/view?usp=sharing
