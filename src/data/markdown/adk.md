# ADK Codelab Walkthrough

In this hands-on codelab, you will work with Google's **Agent Development Kit (ADK)** to build a fully functional, self-correcting database schema translator.

## Step-by-Step Instructions

### Step 1: Initialize ADK Session
Establish structural connections to databases and models:
```typescript
import { adk } from "@google/adk-core";

const session = adk.createSession({
  provider: 'gemini-2.5-flash',
  apiKey: process.env.GEMINI_API_KEY
});
```

### Step 2: Declare Tools
Define your query execution tool:
```typescript
session.registerTool({
  name: 'runSqlQuery',
  description: 'Runs read-only Postgres operations...',
  callback: async ({ query }) => db.execute(query)
});
```

### Step 3: Connect LLM Feedback Node
Setup constraints to catch SQL Exceptions and pass them directly back to the planning stack for immediate autonomous debugging.

This builds a robust foundation. If the query fails due to syntax or schema misalignment, the agent will rewrite and retry the query up to 3 times before returning an error.
