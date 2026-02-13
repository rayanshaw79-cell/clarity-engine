# Clarity Engine

**Clarity Engine** is an AI-powered career strategy platform that transforms professional ambiguity into actionable 90-day execution plans. By leveraging multi-agent AI systems, it analyzes your professional identity, generates strategic career paths, and builds data-driven protocols to help you navigate your career with confidence.

![Clarity Engine Banner](https://via.placeholder.com/1200x400?text=Clarity+Engine) 
*(Replace with actual screenshot/banner)*

## 🚀 Features

-   **Deep Identity Analysis**: Uses AI to deconstruct your professional history into patterns, archetypes, and energy audits.
-   **Strategic Decision Engine**: Generates distinct, viable career paths based on your constraints and risk profile.
-   **Execution Workflows**: Converts high-level strategy into a relentless, day-by-day 90-day execution protocol.
-   **Guardrailed AI Agents**: Custom-tuned AI agents (Identity, Decision, Workflow) that avoid generic advice and force hard trade-offs.
-   **Premium UI/UX**: A polished, responsive interface built with Tailwind CSS, Framer Motion, and modern design principles.

## 🛠️ Tech Stack

-   **Framework**: [Next.js 15](https://nextjs.org/) (App Router, Server Actions)
-   **Language**: [TypeScript](https://www.typescriptlang.org/)
-   **AI Integration**: [Vercel AI SDK](https://sdk.vercel.ai/) (Google Generative AI Provider)
-   **Database & Auth**: [Supabase](https://supabase.com/)
-   **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
-   **Animations**: [Framer Motion](https://www.framer.com/motion/)
-   **Validation**: [Zod](https://zod.dev/)

## 🏁 Getting Started

### Prerequisites

-   Node.js 18+
-   npm or pnpm
-   A Supabase project
-   Google AI Studio API Key (Gemini)

### Installation

1.  **Clone the repository**
    ```bash
    git clone https://github.com/rayanshaw79-cell/clarity-engine.git
    cd clarity-engine
    ```

2.  **Install dependencies**
    ```bash
    npm install
    ```

3.  **Set up environment variables**
    Create a `.env.local` file in the root directory and add:
    ```env
    NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
    NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
    GOOGLE_GENERATIVE_AI_API_KEY=your_gemini_api_key
    ```

4.  **Run the development server**
    ```bash
    npm run dev
    ```
    Open [http://localhost:3000](http://localhost:3000) with your browser.

## 🧠 AI Agent Architecture

Clarity Engine employs a multi-agent system:

1.  **Identity Agent**: "Profile Architect" - Extracts structured identity from unstructured inputs.
2.  **Decision Agent**: "Choice Architect" - Generates 3 distinct paths based on constraints.
3.  **Workflow Agent**: "Execution Architect" - Builds the 90-day sprint plan.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.
