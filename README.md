# 🚀 VibeCode Editor

A full-featured **browser-based coding environment** with AI-powered assistance.
Built with **Next.js**, **WebContainer**, **Monaco Editor** and **TypeScript**, VibeCode Editor lets you instantly spin up projects, edit code, run it in the browser and get AI suggestions & completions — just like a personal Copilot.

---

## ✨ Features

- 🌐 **In-browser runtime** using [WebContainer](https://webcontainers.io/) — run Node.js projects entirely in your browser.
- 📝 **Rich code editor** powered by [Monaco Editor](https://microsoft.github.io/monaco-editor/).
- 🧠 **AI Copilot**:
  - Chat with the AI about your code.
  - Get real-time code completions.
- 📦 **Project Templates** (TypeScript):
  - React
  - Next.js
  - Express
  - Hono
  - Vue
  - Angular
  *(choose a template and start coding instantly)*

- 🗄 **Database**: MongoDB Atlas + Prisma ORM for user/projects metadata.
- ⚡ Run, edit and save projects all inside the browser — no local setup required.

---

## 🛠 Tech Stack

- **Frontend**: Next.js 15 (App Router), TypeScript, TailwindCSS, ShadCN, XTerm, Zustand
- **Editor**: Monaco Editor
- **Runtime**: WebContainer (Node.js in the browser)
- **AI**: This service provides an OpenAI API-compatible interface for easy integration.
- **Database**: MongoDB Atlas
- **ORM**: Prisma

---

## 🚀 Getting Started

```bash
git clone https://github.com/eivs/vibe-code-editor.git
cd vibe-code-editor
npm install
npm run dev

```

## ⚙️ Environment Variables

Create a `.env.local` file in the root directory and set the following variables:

```env
# Database (MongoDB Atlas)
DATABASE_URL=

# Auth secret for NextAuth (or custom auth)
AUTH_SECRET=

# GitHub OAuth credentials
AUTH_GITHUB_ID=
AUTH_GITHUB_SECRET=

# Google OAuth credentials
AUTH_GOOGLE_ID=
AUTH_GOOGLE_SECRET=

# Custom OpenAI-compatible API for AI assistant.
LLM_ENDPOINT=
LLM_API_KEY=
LLM_MODEL=
```

## 🧠 How It Works

1. **Template Selection**
   User picks a template (**React**, **Next.js**, **Express**, **Hono**, **Vue**, **Angular**) — all in TypeScript.

2. **WebContainer**
   Spins up a full **Node.js environment** directly in the browser with the chosen template.

3. **Monaco Editor**
   Loads the project files with:
   - Syntax highlighting
   - IntelliSense
   - Rich editing features

4. **AI Assistant**
   Customizable AI service providers and models.:
   - 💡 Code completions
   - 💬 In-editor chat & help

5. **Prisma + MongoDB Atlas**
   Stores:
   - User sessions
   - Project metadata
   - File structures


## 🤝 Contributing

Contributions, issues and feature requests are welcome!
Feel free to check [issues page](./issues) or open a pull request.
