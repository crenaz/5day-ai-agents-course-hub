# Day 1: Building Scalable Agentic Workflows

Welcome to Day 1! Today, we transition from standard prompt wrappers to robust, autonomous execution pipelines. We study how memory, tool calling, and self-correction build trustworthy software loops.

## Interactive Concepts

Agentic systems differ fundamentally from basic RAG or static generation. They employ a loops-of-re-execution mechanism:

```
[User Goal] ──> [Task Planner] ──> [Tool Execution]
                        ▲                  │
                        │                  ▼
                 [Self Correction] <── [Verify Output]
```

## Key Architectural Dimensions

1. **State Persistence**: How agent sessions retain working memories without exceeding token context boundaries.
2. **Explicit Planning Blocks**: Forcing models to generate intermediate `Thought`, `Action`, and `Result` steps before acting.
3. **Graceful Tool Recoveries**: Safely parsing malformed arguments, catching syntax errors mid-stream, and asking the LLM to self-correct its JSON outputs recursively.

## Exercise: Write a Tool-Calling Wrapper
Write a function that hooks an external calculator or weather microservice and processes multiple errors securely.

```typescript
import { GoogleGenAI } from "@google/genai";
const ai = new GoogleGenAI();

async function runAutonomousLoop() {
  const result = await ai.models.generateContent({
    model: 'gemini-2.5-flash',
    contents: 'Check current inventory and draft an alert if under 5 units...',
    config: {
      tools: [{ functionDeclarations: [ inventoryCheckDecl ] }]
    }
  });
  // Handle decisions autonomously...
}
```
