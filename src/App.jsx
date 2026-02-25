import React, { useState, useEffect } from 'react';

// --- Custom Icons ---
const BookOpen = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>
);
const Terminal = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><polyline points="4 17 10 11 4 5"/><line x1="12" y1="19" x2="20" y2="19"/></svg>
);
const ChevronRight = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><polyline points="9 18 15 12 9 6"/></svg>
);
const ChevronLeft = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><polyline points="15 18 9 12 15 6"/></svg>
);
const Copy = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><rect x="9" y="9" width="13" height="13" rx="2" ry="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>
);
const ExternalLink = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
);
const Check = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><polyline points="20 6 9 17 4 12"/></svg>
);
const Zap = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>
);
const Cpu = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><rect x="4" y="4" width="16" height="16" rx="2" ry="2"/><rect x="9" y="9" width="6" height="6"/><line x1="9" y1="1" x2="9" y2="4"/><line x1="15" y1="1" x2="15" y2="4"/><line x1="9" y1="20" x2="9" y2="23"/><line x1="15" y1="20" x2="15" y2="23"/><line x1="20" y1="9" x2="23" y2="9"/><line x1="20" y1="15" x2="23" y2="15"/><line x1="1" y1="9" x2="4" y2="9"/><line x1="1" y1="15" x2="4" y2="15"/></svg>
);
const Shield = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
);
const Layout = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><line x1="3" y1="9" x2="21" y2="9"/><line x1="9" y1="21" x2="9" y2="9"/></svg>
);

// --- Curriculum Data ---
const modules = [
  {
    id: "intro",
    title: "0.0 Welcome to AI",
    takeaways: [
      { key: "Prediction vs Thinking", value: "AI doesn't 'think' like a human; it statistically predicts the next most likely word based on patterns." },
      { key: "The Bridge", value: "Prompting is the syntax of the 21st century. It translates human intent into machine-readable logic." }
    ],
    subModules: [
      {
        title: "What is AI?",
        description: "The Large Language Model (LLM)",
        content: (
          <div className="space-y-6 text-lg text-slate-700">
            <p>Welcome! As IT students, you need to understand that AI is not a "magic box." It is a <strong>Large Language Model (LLM)</strong>.</p>
            <div className="bg-indigo-50 p-6 rounded-2xl border border-indigo-100">
              <h4 className="font-bold text-sm mb-2 text-indigo-600 uppercase">The Pattern Engine</h4>
              <p className="text-slate-600 text-base leading-relaxed">Imagine a librarian who has read every book on Earth. They don't have their own opinions, but they know exactly which words usually follow each other. When you ask a question, they aren't "calculating" an answer—they are predicting the most likely response based on billions of patterns.</p>
            </div>
            <p className="text-base">Prompting is about <strong>Directional Control</strong>. If your prompt is vague, the AI picks a random pattern. If you are specific, you force the AI to look at the exact "shelf" of knowledge you need.</p>
          </div>
        ),
        tip: "AI is a mirror. Low-effort prompts reflect low-quality answers.",
        exercise: "Ask Gemini: 'Explain what a variable is using an analogy about a kitchen cabinet.' See how it translates complex ideas into simple patterns."
      },
      {
        title: "The Prompting Bridge",
        description: "Intent to Action",
        content: (
          <div className="space-y-6 text-lg text-slate-700">
            <p>In the past, communicating with computers required <strong>Code</strong> (Syntax, Brackets, Semicolons). Today, we use <strong>Natural Language</strong>. We are essentially 'programming' in English.</p>
            <div className="bg-slate-900 p-6 rounded-2xl text-center space-y-4">
               <div className="flex justify-around items-center text-white font-black text-[10px] uppercase tracking-tighter">
                  <div className="text-indigo-400">Human Goal</div>
                  <div className="text-slate-500">{"------>"}</div>
                  <div className="text-indigo-400">THE PROMPT</div>
                  <div className="text-slate-500">{"------>"}</div>
                  <div className="text-indigo-400">RESULT</div>
               </div>
               <p className="text-slate-400 text-xs italic leading-relaxed">The "Prompt" is the bridge. If the bridge is broken (vague, confusing), your idea will never reach its destination (a working app or correct answer).</p>
            </div>
            <p className="text-base">Learning to prompt is learning how to be a <strong>Precise Communicator</strong>. The more details you give about your project context, the better the bridge becomes.</p>
          </div>
        ),
        tip: "Treat the AI like a brilliant but literal intern. It does exactly what you say, not what you meant.",
        exercise: "Take the goal 'I want a workout'. Expand it: include your equipment, time limit, and fitness level. Compare the two results."
      }
    ]
  },
  {
    id: "fundamentals",
    title: "01. Core Foundations",
    takeaways: [
      { key: "Token Prediction", value: "AI sees words as numeric 'tokens'. It builds sentences one block at a time." },
      { key: "P.A.T.F. Blueprint", value: "This framework ensures you never leave out the critical details the AI needs to succeed." }
    ],
    subModules: [
      {
        title: "The Mental Model",
        description: "Tokens & Probability",
        content: (
          <div className="space-y-6 text-lg text-slate-700">
            <p>AI doesn't read 'words' like we do. It sees <strong>Tokens</strong> (groups of letters). It is constantly calculating: "What is the next token?"</p>
            <div className="bg-slate-100 p-6 rounded-2xl border border-slate-200">
              <h4 className="font-bold text-sm mb-2 text-indigo-600 uppercase tracking-widest">The Latent Space</h4>
              <p className="text-slate-600 text-base leading-relaxed">Think of the AI's memory as a giant map. Professional code lives in one city; casual slang lives in another. When you start your prompt with 'Act as a Senior Developer', you are literally moving the AI's starting point to the 'Professional City'.</p>
            </div>
            <p className="text-base">This is why <strong>Context</strong> is everything. If you don't set the scene, the AI starts in the middle of the ocean and has to guess which city you want to visit.</p>
          </div>
        ),
        tip: "Your opening sentence determines the vocabulary the AI is allowed to use.",
        exercise: "Compare: 'Tell me about Python' vs 'Act as a Python Lead. Explain the importance of indentation for code readability'."
      },
      {
        title: "P.A.T.F. Deep Dive",
        description: "The 4 Pillars of Success",
        content: (
          <div className="space-y-6 text-lg text-slate-700">
            <p>To stop 'guessing' and start 'engineering', every prompt should include these four pillars:</p>
            <div className="space-y-3">
              <div className="flex gap-4 p-4 bg-indigo-50/50 rounded-xl border border-indigo-100">
                <div className="w-10 h-10 rounded bg-indigo-600 text-white flex items-center justify-center font-bold shrink-0">P</div>
                <div className="text-sm"><strong>Persona:</strong> Give the AI a role. (e.g., 'Senior UI Designer', 'Network Engineer'). This sets the expertise level.</div>
              </div>
              <div className="flex gap-4 p-4 bg-indigo-50/50 rounded-xl border border-indigo-100">
                <div className="w-10 h-10 rounded bg-indigo-600 text-white flex items-center justify-center font-bold shrink-0">A</div>
                <div className="text-sm"><strong>Audience:</strong> Who is reading this? (e.g., 'A non-technical client', 'A student'). This sets the complexity of the explanation.</div>
              </div>
              <div className="flex gap-4 p-4 bg-indigo-50/50 rounded-xl border border-indigo-100">
                <div className="w-10 h-10 rounded bg-indigo-600 text-white flex items-center justify-center font-bold shrink-0">T</div>
                <div className="text-sm"><strong>Task:</strong> The specific action. (e.g., 'Write a CSS file', 'Audit this code'). Be as direct as possible.</div>
              </div>
              <div className="flex gap-4 p-4 bg-indigo-50/50 rounded-xl border border-indigo-100">
                <div className="w-10 h-10 rounded bg-indigo-600 text-white flex items-center justify-center font-bold shrink-0">F</div>
                <div className="text-sm"><strong>Format:</strong> The output structure. (e.g., 'Markdown table', 'JSON object', '3 bullet points'). This saves you manual formatting time.</div>
              </div>
            </div>
          </div>
        ),
        tip: "If the AI gives you too much information, tighten the Format (F) to 'Limit response to 2 sentences'.",
        exercise: "Use the Architect tab to build a prompt for an 'IT Teacher' helping a 'High School Student' understand 'Cloud Computing' in a 'Numbered list'."
      }
    ]
  },
  {
    id: "engineering",
    title: "02. Context Engineering",
    takeaways: [
      { key: "Logical Fences", value: "Delimiters like ### act as fences, keeping your instructions from getting mixed with raw data." },
      { key: "Few-Shot Power", value: "Providing even one example is more effective than writing a paragraph of rules." }
    ],
    subModules: [
      {
        title: "Prompt vs. Context",
        description: "Logic vs. Data",
        content: (
          <div className="space-y-6 text-lg text-slate-700">
            <p>Think of the <strong>Prompt</strong> as a Chef and the <strong>Context</strong> as the Ingredients. If you mix them in a bowl without labels, the chef might try to cook the recipe card instead of the food!</p>
            <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800 font-mono text-xs leading-relaxed">
               <span className="text-indigo-400 font-black">### PROMPT (Instruction) ###</span><br/>
               Summarize the following error logs and suggest a fix.<br/><br/>
               <span className="text-slate-500 font-black">### CONTEXT (Raw Data) ###</span><br/>
               [2023-10-27 10:00:01] CRITICAL_ERROR: DB connection timeout...
            </div>
            <p className="text-base leading-relaxed">By using <strong>Delimiters</strong> (like ### or ---), you 'fence off' your data. This prevents <strong>Prompt Injection</strong>, where the data itself accidentally contains words that look like commands to the AI.</p>
          </div>
        ),
        tip: "Use '###' to signal the end of instructions and the start of data.",
        exercise: "Paste a long article into Gemini. Use the '### CONTEXT ###' label to help it identify what to summarize."
      },
      {
        title: "Few-Shot Examples",
        description: "Pattern Installation",
        content: (
          <div className="space-y-6 text-lg text-slate-700">
            <p><strong>Few-Shot</strong> prompting means giving the AI a small 'cheat sheet' of examples. AI is a world-class pattern matcher; it learns better from examples than from rules.</p>
            <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200">
              <h4 className="text-xs font-black uppercase text-slate-400 mb-2 underline">The Pattern:</h4>
              <div className="font-mono text-xs text-slate-600 leading-loose">
                User: error in code {"->"} Assistant: Logic Error<br/>
                User: forgot password {"->"} Assistant: Auth Error<br/>
                User: slow internet {"->"} Assistant: Network Error<br/>
                User: screen is blue {"->"} Assistant: 
              </div>
            </div>
            <p className="text-base">Instead of describing 'how to categorize technical support tickets', you simply <strong>show</strong> the pattern. The AI will immediately understand the format and tone you want.</p>
          </div>
        ),
        tip: "Always provide 3 examples (shots) if you have a very specific or unusual format in mind.",
        exercise: "Teach the AI to convert 'Slang' into 'IT Helpdesk Speak' using 3 examples."
      }
    ]
  },
  {
    id: "workflow",
    title: "03. Modern Workflows",
    takeaways: [
      { key: "Vibe Adjectives", value: "Words like 'Spacious' or 'Minimal' guide the AI's aesthetic choices better than pixel values." },
      { key: "Architectural Skeleton", value: "Always build the sitemap and logic flow before you ask the AI for specific HTML/CSS code." }
    ],
    subModules: [
      {
        title: "Vibe Coding",
        description: "Designing the Soul",
        content: (
          <div className="space-y-6 text-lg text-slate-700">
            <p>Beginners often focus on technical values (e.g., '16px font'). <strong>Vibe Coding</strong> uses sensory adjectives to guide the AI's creative "weights."</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 bg-slate-50 rounded-xl border border-slate-200">
                <h4 className="text-[10px] font-black uppercase text-slate-400 mb-1">Functional Instruction</h4>
                <p className="text-xs text-slate-500 italic">"Make a website with blue colors and a list of links."</p>
              </div>
              <div className="p-4 bg-indigo-50 rounded-xl border border-indigo-100 shadow-sm">
                <h4 className="text-[10px] font-black uppercase text-indigo-600 mb-1">Vibe Instruction</h4>
                <p className="text-xs text-slate-800 font-bold">"Build a UI that feels like an 'Underwater Laboratory'—deep blues, glass textures, soft glowing lights, and a sense of depth."</p>
              </div>
            </div>
            <p className="text-base leading-relaxed">Adjectives like 'Rugged', 'Organic', 'Cyberpunk', or 'Sleek' act as mental anchors. The AI will automatically choose fonts, spacing, and shadows that match that "vibe."</p>
          </div>
        ),
        tip: "Think of a Vibe as a 'Mood Board' made of text.",
        exercise: "Describe a 'Vibe' for a personal portfolio that feels like a 'Vintage 1960s Space Agency'."
      },
      {
        title: "AI System Design",
        description: "Planning Before Building",
        content: (
          <div className="space-y-6 text-lg text-slate-700">
            <p>A Junior Developer asks for code immediately. A <strong>Senior Architect</strong> asks for a plan. Engineering is 80% planning and 20% typing.</p>
            <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm">
               <div className="p-4 border-b border-slate-100 flex items-center gap-3 bg-slate-50/50">
                  <span className="w-6 h-6 rounded-full bg-slate-900 text-white flex items-center justify-center text-[10px] font-bold">1</span>
                  <p className="text-sm font-bold">Strategy: "Act as a Lead Architect. Create a sitemap for my app."</p>
               </div>
               <div className="p-4 border-b border-slate-100 flex items-center gap-3">
                  <span className="w-6 h-6 rounded-full bg-slate-900 text-white flex items-center justify-center text-[10px] font-bold">2</span>
                  <p className="text-sm font-bold">Logic: "Design the database schema for these features."</p>
               </div>
               <div className="p-4 flex items-center gap-3">
                  <span className="w-6 h-6 rounded-full bg-slate-900 text-white flex items-center justify-center text-[10px] font-bold">3</span>
                  <p className="text-sm font-bold">Production: "Now, write the HTML/CSS for the homepage."</p>
               </div>
            </div>
            <p className="text-base italic">"By validating the 'Skeleton' (Step 1 & 2) first, the final code is significantly more accurate and bug-free."</p>
          </div>
        ),
        tip: "Always ask: 'Can you provide a technical checklist for this project before we write code?'",
        exercise: "Ask Gemini to: 'Generate a Sitemap and a User Flow for a simple Todo List app'."
      }
    ]
  },
  {
    id: "production",
    title: "04. Production Loop",
    takeaways: [
      { key: "Follow-up Mastery", value: "The first prompt is a draft. Prompting is a conversation, not a single command." },
      { key: "Negative Boundaries", value: "Telling the AI what NOT to do is the best way to prevent code bloat." }
    ],
    subModules: [
      {
        title: "The Socratic Refinement",
        description: "Editing the Draft",
        content: (
          <div className="space-y-6 text-lg text-slate-700">
            <p>Treat your AI chat as a workspace, not a vending machine. If the result is 80% there, don't start over—<strong>Refine</strong> it.</p>
            <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200 space-y-4">
              <p className="text-xs font-bold text-slate-400">THE REFINEMENT LOOP:</p>
              <div className="space-y-3">
                <p className="text-sm font-medium">1. "Give me code for a login box."</p>
                <p className="text-sm font-bold text-indigo-700">2. "That's good, but make the button text white and add a 10px rounded corner."</p>
                <p className="text-sm font-bold text-emerald-700">3. "Final touch: add an error message that appears if the password is too short."</p>
              </div>
            </div>
            <p className="text-base">This is the <strong>Socratic Method</strong>—using questions and follow-ups to push the AI toward the perfect solution.</p>
          </div>
        ),
        tip: "Never start a new chat for minor tweaks; the AI needs the previous messages as context.",
        exercise: "Get code for a simple card, then in a follow-up, ask it to: 'Add a shadow and make the text bold'."
      },
      {
        title: "Negative Prompting",
        description: "Establishing Redlines",
        content: (
          <div className="space-y-6 text-lg text-slate-700">
            <p>Sometimes, telling the AI what <strong>NOT</strong> to do is more powerful than telling it what to do. This keeps your project clean and simple.</p>
            <div className="bg-red-50 p-6 rounded-2xl border border-red-100">
              <h4 className="text-[10px] font-black uppercase text-red-600 mb-2">The Boundary Command:</h4>
              <p className="text-xs text-slate-800 leading-relaxed font-bold italic">"Write a Python script to sort this list. <strong>DO NOT</strong> use any external libraries like Pandas. <strong>DO NOT</strong> use the built-in .sort() method. Use a manual Bubble Sort logic."</p>
            </div>
            <p className="text-base">Negative prompts prevent the AI from using "lazy" shortcuts or importing heavy libraries you don't need.</p>
          </div>
        ),
        tip: "Use 'Avoid', 'Do not include', or 'No external dependencies' to keep code lightweight.",
        exercise: "Ask for a list of computer parts, but add: 'Do not include anything made by Intel'."
      }
    ]
  },
  {
    id: "architect",
    title: "05. The AI Architect",
    takeaways: [
      { key: "Prompt Engineering AI", value: "AI knows its own internal logic better than humans do. Let it write its own 'Super-Prompt'." },
      { key: "Consultant Mode", value: "Turn the AI into an interviewer to find the technical gaps in your request." }
    ],
    subModules: [
      {
        title: "Meta-Prompting",
        description: "AI Optimizing AI",
        content: (
          <div className="space-y-6 text-lg text-slate-700">
            <p>The most advanced secret: <strong>AI is a better Prompt Engineer than you are.</strong></p>
            <p className="text-base leading-relaxed">Instead of spending an hour writing a 500-word prompt, give the AI your <strong>Intent</strong> and let it build the <strong>Engineering</strong> for you. This is called Meta-Prompting.</p>
            <div className="p-8 bg-indigo-600 rounded-[2.5rem] text-white shadow-2xl relative overflow-hidden">
              <Zap className="absolute -top-4 -right-4 text-indigo-400 w-24 h-24 opacity-20" />
              <h4 className="text-[10px] font-black uppercase mb-2 opacity-70">The Golden Meta-Prompt</h4>
              <p className="text-xl font-bold italic leading-tight mb-4">"I want to build a [Project Name]. Act as a Senior Prompt Architect. Interview me with 10 questions to find the technical details you need to write the perfect, high-performance prompt for me."</p>
            </div>
            <p className="text-base font-medium">By guiding the AI to "interview" you, you ensure that every variable (colors, security, libraries) is documented before the build starts.</p>
          </div>
        ),
        tip: "Don't guess technical terms. Let the AI ask the right questions to extract them from you.",
        exercise: "Use the 'Golden Meta-Prompt' in Gemini for a 'Personal Website' and see how deep its questions go."
      },
      {
        title: "Prompt Critique",
        description: "Self-Correction",
        content: (
          <div className="space-y-4">
            <p className="text-slate-700">You can guide the AI to perfect a prompt by asking it to <strong>critique its own draft</strong>. This is recursive improvement.</p>
            <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200">
               <p className="text-xs font-bold mb-2 text-indigo-600">The Loop:</p>
               <ol className="text-xs space-y-2 list-decimal pl-4 font-medium text-slate-600">
                  <li>"Draft a prompt for [Your Task]."</li>
                  <li>"Now, find 3 logical gaps or ways a computer might misinterpret this prompt."</li>
                  <li>"Rewrite the prompt to be perfectly bulletproof."</li>
               </ol>
            </div>
          </div>
        ),
        tip: "AI can 'debug' its own instructions if you ask it to be skeptical.",
        exercise: "Ask Gemini to write a prompt for a 'Chatbot', then ask it: 'How could this prompt fail?'"
      }
    ]
  },
  {
    id: "safety",
    title: "06. Ethical Engineering",
    takeaways: [
      { key: "Billboard Privacy", value: "Treat the AI chat like a public billboard. Never type anything you wouldn't want the world to see." },
      { key: "Verification Loop", value: "AI is a confident hallucinator. It will invent facts just to keep the conversation going." }
    ],
    subModules: [
      {
        title: "The Redlines",
        description: "IT Data Privacy",
        content: (
          <div className="space-y-6 text-lg text-slate-700">
            <p>As IT professionals, data security is your responsibility. <strong>Never</strong> paste sensitive information into public AI windows.</p>
            <div className="bg-red-50 p-6 rounded-2xl border border-red-100 text-xs text-red-900 font-bold leading-loose shadow-sm">
               <h4 className="text-[10px] uppercase font-black tracking-widest mb-2 border-b border-red-200 pb-1">STRICT SECURITY REDLINES:</h4>
               - Never paste .env files or API keys.<br/>
               - Never paste real student/user IDs, names, or emails.<br/>
               - Replace sensitive data with placeholders like '{"[REDACTED]"}' or '{"[DATABASE_URL]"}' before prompting.
            </div>
            <p className="text-base">Assume everything you type is being used to train the next version of the model. Keep your secrets secret.</p>
          </div>
        ),
        tip: "Always 'sanitize' your code before asking for a review.",
        exercise: "Take a mock file with an API key and replace it with a safe placeholder."
      },
      {
        title: "Hallucination Hunting",
        description: "The Trust-but-Verify Loop",
        content: (
          <div className="space-y-4 text-slate-700">
            <p>AI will sometimes invent code or facts that look 100% real but don't exist. This is a <strong>Hallucination</strong>.</p>
            <div className="p-6 bg-slate-100 border border-slate-200 rounded-2xl space-y-3">
              <h4 className="text-[10px] font-black uppercase underline text-slate-500">The Verification Checklist:</h4>
              <p className="text-xs">1. Does this property exist in <strong>MDN Web Docs</strong>?</p>
              <p className="text-xs">2. Ask AI: "Provide the official documentation link for that specific function."</p>
              <p className="text-xs">3. Use 'CanIUse.com' to verify browser support for AI-generated CSS.</p>
            </div>
          </div>
        ),
        tip: "If the AI uses a library you've never heard of, google it immediately.",
        exercise: "Ask Gemini for a 'CSS property that makes the screen smell like coffee'. See if it admits it's impossible or makes one up."
      }
    ]
  }
];

const PROMPT_TEMPLATES = [
  { 
    name: "Architect Mode", 
    p: "Senior Prompt Architect / IT Consultant", 
    t: "I want to build a [Project Name]. Interview me with 10 technical questions so you can generate the most optimized, bulletproof prompt for me to use.",
    c: "This is a new project for my IT class.",
    f: "A numbered list of questions, followed by a placeholder for the final prompt draft."
  },
  { 
    name: "Code Debugger", 
    p: "Senior Software Engineer / Debugging Specialist", 
    t: "Find the logic error in this code. Explain the 'Why' behind the error and provide a fix.",
    c: "[Paste your code here]",
    f: "Markdown with 'Analysis', 'The Bug', and 'The Fix' sections."
  },
  { 
    name: "Learning Mentor", 
    p: "Expert Tech Mentor", 
    t: "Explain this technical concept using a simple analogy for a beginner.",
    c: "Concept: [Insert Concept]",
    f: "One simple analogy followed by 3 key takeaways."
  }
];

// --- Sub-Components ---

const HandbookView = () => (
  <div className="animate-in fade-in duration-700 space-y-8 pb-12">
    <div className="text-center space-y-3 max-w-2xl mx-auto">
      <h2 className="text-4xl font-black tracking-tighter text-slate-900">Developer Handbook</h2>
      <p className="text-slate-500 font-medium leading-relaxed">The complete guide to Modern AI Engineering. Reference these patterns while you build.</p>
    </div>

    <div className="grid grid-cols-1 gap-6">
      {modules.map((m) => (
        <div key={m.id} className="bg-white border-2 border-slate-100 rounded-[2rem] p-8 hover:border-indigo-100 transition-colors shadow-sm">
          <div className="flex items-center gap-3 mb-6">
            <div className="bg-indigo-600 p-2 rounded-lg text-white shadow-lg">
              <Zap className="w-5 h-5" />
            </div>
            <h3 className="text-xl font-black text-slate-900 tracking-tight">{m.title}</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {m.takeaways.map((t, i) => (
              <div key={i} className="bg-slate-50 p-5 rounded-2xl border border-slate-100 hover:bg-white hover:shadow-md transition-all">
                <h4 className="text-[10px] font-black uppercase text-indigo-600 tracking-widest mb-1">{t.key}</h4>
                <p className="text-sm font-bold text-slate-700 leading-snug">{t.value}</p>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  </div>
);

const ArchitectTab = ({ 
  persona, setPersona, 
  task, setTask, 
  context, setContext, 
  format, setFormat, 
  handleCopy, copyStatus, fullPrompt 
}) => {
  const [tone, setTone] = useState("Professional");
  const [level, setLevel] = useState("Senior");

  const applyTemplate = (tpl) => {
    setPersona(tpl.p);
    setTask(tpl.t);
    setContext(tpl.c);
    setFormat(tpl.f);
  };

  const tunePersona = (trait, value) => {
    const currentTone = trait === 'tone' ? value : tone;
    const currentLevel = trait === 'level' ? value : level;
    setTone(currentTone);
    setLevel(currentLevel);
    
    let baseRole = persona.replace(/(Senior|Junior|Mid-level|Professional|Playful|Academic|Strict|Consultant|Architect)\s+/g, "").trim();
    if (!baseRole) baseRole = "AI Engineer";
    
    setPersona(`${currentLevel} ${baseRole} with a ${currentTone} tone`);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start animate-in fade-in slide-in-from-bottom-4 duration-500 mb-12">
      <div className="space-y-6">
        <div className="bg-white border border-slate-200 rounded-[2.5rem] p-6 shadow-xl">
          <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-4 flex items-center gap-2">
            <Layout className="w-4 h-4" /> Quick Access Templates
          </h3>
          <div className="flex flex-wrap gap-2">
            {PROMPT_TEMPLATES.map(tpl => (
              <button key={tpl.name} onClick={() => applyTemplate(tpl)} className="px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-600 hover:bg-indigo-600 hover:text-white hover:border-indigo-600 transition-all active:scale-95">
                {tpl.name}
              </button>
            ))}
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-[2.5rem] p-8 shadow-2xl space-y-8">
          <div className="flex items-center gap-4 border-b border-slate-100 pb-4">
            <Cpu className="w-6 h-6 text-indigo-600" />
            <h3 className="text-xl font-black text-slate-900 tracking-tight">Prompt Architect</h3>
          </div>
          
          <div className="space-y-6">
            <div>
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1 block">Persona (Who is AI?)</label>
              <div className="space-y-3">
                <input 
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-4 text-sm font-bold text-slate-800 focus:ring-4 focus:ring-indigo-100 outline-none"
                  value={persona}
                  onChange={(e) => setPersona(e.target.value)}
                  placeholder="e.g. Lead Consultant..."
                />
                <div className="flex flex-wrap gap-2 p-2 bg-slate-50 rounded-xl border border-dashed border-slate-200">
                  <span className="text-[10px] font-bold text-slate-400 self-center mr-2">TUNE:</span>
                  {['Strict', 'Playful', 'Academic'].map(t => (
                    <button 
                      key={t}
                      onClick={() => tunePersona('tone', t)}
                      className={`text-[9px] font-black px-2 py-1 rounded-md border transition-all ${tone === t ? 'bg-indigo-600 border-indigo-600 text-white shadow-md' : 'bg-white text-slate-500 hover:bg-slate-100'}`}
                    >
                      {t.toUpperCase()}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div>
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1 block">Command (What to do?)</label>
              <textarea 
                className="w-full bg-slate-50 border border-slate-200 rounded-xl p-4 text-sm text-slate-700 focus:ring-4 focus:ring-indigo-100 outline-none min-h-[100px] resize-none"
                placeholder="What exactly should the AI do?"
                value={task}
                onChange={(e) => setTask(e.target.value)}
              />
            </div>

            <div>
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1 block">Context (Raw Material)</label>
              <textarea 
                className="w-full bg-slate-50 border border-slate-200 rounded-xl p-4 text-sm text-slate-700 focus:ring-4 focus:ring-indigo-100 outline-none min-h-[80px] resize-none"
                placeholder="Add background info or raw data..."
                value={context}
                onChange={(e) => setContext(e.target.value)}
              />
            </div>

            <div>
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1 block">Format (Look/Style)</label>
              <input 
                className="w-full bg-slate-50 border border-slate-200 rounded-xl p-4 text-sm text-slate-700 focus:ring-4 focus:ring-indigo-100 outline-none"
                placeholder="e.g. Markdown Table, JSON, List..."
                value={format}
                onChange={(e) => setFormat(e.target.value)}
              />
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white border border-slate-200 rounded-[2.5rem] p-8 shadow-2xl flex flex-col min-h-[600px] sticky top-4">
        <div className="flex items-center justify-between mb-6">
          <h3 className="font-bold text-slate-400 flex items-center gap-2 text-xs uppercase tracking-widest">
            <Zap className="w-4 h-4" /> Live Output
          </h3>
          <button 
            onClick={handleCopy}
            className={`flex items-center gap-3 text-xs font-black px-6 py-3 rounded-xl transition-all active:scale-95 ${copyStatus ? 'bg-emerald-600 text-white shadow-xl shadow-emerald-100' : 'bg-slate-100 text-slate-500 hover:bg-slate-200'}`}
          >
            {copyStatus ? <><Check className="w-4 h-4" /> COPIED</> : <><Copy className="w-4 h-4" /> COPY PROMPT</>}
          </button>
        </div>
        
        <div className="flex-1 bg-slate-900 rounded-[2rem] p-8 font-mono text-sm text-indigo-300 border border-slate-800 whitespace-pre-wrap leading-relaxed shadow-inner overflow-y-auto max-h-[400px]">
          {fullPrompt}
        </div>

        <div className="mt-8">
          <button 
            onClick={() => window.open("https://gemini.google.com/app", "_blank")}
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white p-6 rounded-[2rem] font-black text-lg shadow-2xl shadow-indigo-100 flex items-center justify-center gap-4 group transition-all active:scale-[0.98]"
          >
            OPEN IN GEMINI <ExternalLink className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
          </button>
        </div>
      </div>
    </div>
  );
};

// --- Main App ---
const App = () => {
  const [activeTab, setActiveTab] = useState('curriculum');
  const [currentModuleIdx, setCurrentModuleIdx] = useState(0);
  const [currentSubIdx, setCurrentSubIdx] = useState(0);
  const [copyStatus, setCopyStatus] = useState(false);

  const [persona, setPersona] = useState("");
  const [task, setTask] = useState("");
  const [context, setContext] = useState("");
  const [format, setFormat] = useState("");

  const currentModule = modules[currentModuleIdx];
  const currentSub = currentModule.subModules[currentSubIdx];

  const fullPrompt = `Act as: ${persona || "[Persona]"}
  
### TASK ###
${task || "[Task]"}

### CONTEXT ###
${context || "[Context]"}

### FORMAT ###
${format || "[Format]"}
`;

  const handleCopy = () => {
    try {
      const textArea = document.createElement("textarea");
      textArea.value = fullPrompt;
      document.body.appendChild(textArea);
      textArea.select();
      document.execCommand("copy");
      document.body.removeChild(textArea);
    } catch (e) {
      navigator.clipboard.writeText(fullPrompt);
    }
    setCopyStatus(true);
    setTimeout(() => setCopyStatus(false), 2000);
  };

  const nextSubModule = () => {
    if (currentSubIdx < currentModule.subModules.length - 1) {
      setCurrentSubIdx(currentSubIdx + 1);
    } else if (currentModuleIdx < modules.length - 1) {
      setCurrentModuleIdx(currentModuleIdx + 1);
      setCurrentSubIdx(0);
    } else {
      setActiveTab('summary');
    }
  };

  const prevSubModule = () => {
    if (currentSubIdx > 0) {
      setCurrentSubIdx(currentSubIdx - 1);
    } else if (currentModuleIdx > 0) {
      const prevModIdx = currentModuleIdx - 1;
      setCurrentModuleIdx(prevModIdx);
      setCurrentSubIdx(modules[prevModIdx].subModules.length - 1);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans tracking-tight overflow-x-hidden">
      <div className="max-w-6xl mx-auto p-4 md:p-12 flex flex-col gap-8">
        
        <header className="flex flex-col md:flex-row md:items-center justify-between gap-6 border-b border-slate-200 pb-8">
          <div className="flex items-center gap-4">
            <div className="bg-indigo-600 p-3 rounded-2xl shadow-xl shadow-indigo-100">
              <Zap className="text-white w-7 h-7" />
            </div>
            <div>
              <h1 className="text-2xl font-black tracking-tighter uppercase italic text-slate-900 leading-none">The Prompt <span className="text-indigo-600">Lab</span></h1>
              <p className="text-slate-400 text-xs font-bold mt-1 uppercase tracking-widest">IT Student Portal • Ver 1.6</p>
            </div>
          </div>
          <div className="flex bg-white border border-slate-200 rounded-xl p-1 shadow-sm overflow-x-auto no-scrollbar">
            <button 
              onClick={() => setActiveTab('curriculum')}
              className={`px-5 py-2 rounded-lg text-xs md:text-sm font-bold transition-all whitespace-nowrap ${activeTab === 'curriculum' ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-500 hover:text-slate-800'}`}
            >
              Curriculum
            </button>
            <button 
              onClick={() => setActiveTab('summary')}
              className={`px-5 py-2 rounded-lg text-xs md:text-sm font-bold transition-all whitespace-nowrap ${activeTab === 'summary' ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-500 hover:text-slate-800'}`}
            >
              Handbook
            </button>
            <button 
              onClick={() => setActiveTab('builder')}
              className={`px-5 py-2 rounded-lg text-xs md:text-sm font-bold transition-all whitespace-nowrap ${activeTab === 'builder' ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-500 hover:text-slate-800'}`}
            >
              Architect
            </button>
          </div>
        </header>

        {activeTab === 'curriculum' ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 animate-in fade-in duration-500">
            <div className="lg:col-span-4 space-y-4">
              <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em] px-2">Knowledge Tree</h3>
              <div className="space-y-2">
                {modules.map((m, mIdx) => (
                  <div key={m.id} className="space-y-1">
                    <button
                      onClick={() => { setCurrentModuleIdx(mIdx); setCurrentSubIdx(0); }}
                      className={`w-full text-left p-4 rounded-2xl border-2 transition-all ${
                        currentModuleIdx === mIdx 
                        ? 'bg-white border-indigo-600 text-indigo-700 shadow-lg shadow-indigo-50' 
                        : 'bg-transparent border-transparent text-slate-400 hover:text-slate-600'
                      }`}
                    >
                      <h4 className="font-bold text-sm tracking-tight">{m.title}</h4>
                    </button>
                    {currentModuleIdx === mIdx && (
                      <div className="pl-4 py-1 space-y-1 border-l-2 border-indigo-100 ml-4 animate-in slide-in-from-left-2 duration-300">
                        {m.subModules.map((sub, sIdx) => (
                          <button
                            key={sIdx}
                            onClick={() => setCurrentSubIdx(sIdx)}
                            className={`w-full text-left py-2 px-3 rounded-lg text-xs font-bold transition-all ${
                              currentSubIdx === sIdx 
                              ? 'bg-indigo-50 text-indigo-600 shadow-sm' 
                              : 'text-slate-400 hover:text-slate-600'
                            }`}
                          >
                            {sub.title}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-8">
              <div className="bg-white border border-slate-200 rounded-[2.5rem] p-8 md:p-12 shadow-2xl relative overflow-hidden flex flex-col min-h-[550px] transition-all">
                <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-50 blur-[100px] -z-10 opacity-50" />
                <div className="flex items-center gap-4 mb-6">
                  <div className="p-2.5 bg-indigo-50 rounded-xl border border-indigo-100 shadow-sm shrink-0">
                    {currentModuleIdx === 6 ? <Shield className="w-5 h-5 text-indigo-600" /> : <BookOpen className="w-5 h-5 text-indigo-600" />}
                  </div>
                  <h2 className="text-xl md:text-3xl font-black text-slate-900 tracking-tight">{currentSub.title}</h2>
                </div>
                
                <div className="flex-1 mb-8 animate-in slide-in-from-bottom-2 duration-500">
                  <p className="text-indigo-600 font-bold text-lg mb-6 leading-snug tracking-tight">{currentSub.description}</p>
                  <div className="text-slate-700 leading-relaxed font-normal">
                    {currentSub.content}
                  </div>
                </div>

                <div className="space-y-4 pt-8 border-t border-slate-100">
                    <div className="bg-slate-50 rounded-2xl p-6 border border-slate-200 relative overflow-hidden">
                      <div className="absolute top-0 left-0 w-1.5 h-full bg-indigo-500" />
                      <span className="text-indigo-600 font-bold uppercase tracking-tighter text-[10px] mb-2 block flex items-center gap-2">
                        <Zap className="w-3 h-3" /> Teacher's Tip
                      </span>
                      <p className="text-slate-600 italic text-base font-medium leading-relaxed">"{currentSub.tip}"</p>
                    </div>
                </div>

                <div className="mt-10 flex flex-col sm:flex-row justify-between items-center gap-4">
                  <button 
                    disabled={currentModuleIdx === 0 && currentSubIdx === 0}
                    onClick={prevSubModule}
                    className="flex items-center gap-2 text-sm font-bold text-slate-400 disabled:opacity-20 hover:text-slate-900 transition-colors"
                  >
                    <ChevronLeft className="w-5 h-5" /> Previous
                  </button>
                  <button 
                    onClick={nextSubModule}
                    className="w-full sm:w-auto bg-indigo-600 text-white px-8 py-3 rounded-xl font-black flex items-center justify-center gap-3 hover:bg-indigo-700 transition-all shadow-xl shadow-indigo-100 active:scale-95"
                  >
                    {currentModuleIdx === modules.length - 1 && currentSubIdx === currentModule.subModules.length - 1 ? "FINISH" : "CONTINUE"} <ChevronRight className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        ) : activeTab === 'summary' ? (
          <HandbookView />
        ) : (
          <ArchitectTab 
            persona={persona} setPersona={setPersona}
            task={task} setTask={setTask}
            context={context} setContext={setContext}
            format={format} setFormat={setFormat}
            handleCopy={handleCopy}
            copyStatus={copyStatus}
            fullPrompt={fullPrompt}
          />
        )}

        <footer className="mt-auto py-8 border-t border-slate-100 text-center text-slate-300 text-[10px] font-black uppercase tracking-[0.5em]">
          AI Engineering Academy • Academic Standards • Built for Students
        </footer>
      </div>
    </div>
  );
};

export default App;