# Buddy - Your AI Companion

Buddy is a warm, friendly, and supportive AI chatbot built with modern web technologies. It's designed to be more than just an assistant—it's a trusted companion that helps you solve problems, learn new topics, or simply have a great conversation.

![Buddy Chatbot Interface](public/placeholder.svg)

## ✨ Features

- **Warm Personality**: Buddy is designed to be approachable, encouraging, and non-judgmental.
- **Real-time Chat**: Experience fluid, streaming responses for a natural conversation feel.
- **Context-Aware Suggestions**: Get helpful follow-up questions based on the conversation topic.
- **Markdown Support**: Beautifully rendered responses including code snippets, lists, and headers.
- **Responsive Design**: Fully optimized for both desktop and mobile devices.
- **Interactive UI**: Smooth animations and transitions powered by Framer Motion.
- **Dark/Light Mode**: Respects your system preferences for a comfortable viewing experience.

## 🚀 Tech Stack

- **Frontend**: [React](https://reactjs.org/) + [Vite](https://vitejs.dev/)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Components**: [shadcn/ui](https://ui.shadcn.com/)
- **Animations**: [Framer Motion](https://www.framer.com/motion/)
- **Backend**: [Supabase](https://supabase.com/) (Edge Functions)
- **AI Model**: [Gemini 1.5 Flash](https://deepmind.google/technologies/gemini/) (via Lovable AI Gateway)
- **Testing**: [Vitest](https://vitest.dev/)

## 🛠️ Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18 or higher)
- [npm](https://www.npmjs.com/) or [bun](https://bun.sh/)

### Installation

1. Clone the repository:
   ```bash
   git clone <your-repo-url>
   cd Chatbot
   ```

2. Install dependencies:
   ```bash
   npm install
   # or
   bun install
   ```

3. Set up environment variables:
   Create a `.env` file in the root and add your Supabase credentials:
   ```env
   VITE_SUPABASE_URL=your_supabase_url
   VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
   ```

4. Start the development server:
   ```bash
   npm run dev
   # or
   bun dev
   ```

## 📁 Project Structure

```text
src/
├── components/       # UI and Chat-specific components
│   ├── chat/         # Chat message, input, and header components
│   └── ui/           # Reusable shadcn/ui components
├── hooks/            # Custom React hooks (useChat, useTheme, etc.)
├── integrations/     # External service integrations (Supabase)
├── lib/              # Utility functions and shared logic
├── pages/            # Top-level page components (Index, NotFound)
└── test/             # Unit and integration tests
supabase/
└── functions/        # Supabase Edge Functions (AI integration)
```

## 🤖 AI Integration

The chatbot logic resides in a Supabase Edge Function located at `supabase/functions/chat/index.ts`. It uses a carefully crafted system prompt to ensure Buddy maintains its friendly and supportive personality while interacting with the Gemini 1.5 Flash model.

## 🧪 Testing

Run the test suite using Vitest:

```bash
npm run test
```

---

Built with ❤️ using React and Supabase.
