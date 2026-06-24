# Day 0: Getting Started (Environment Setup)

Welcome to the **5-Days of AI Agents Intensive Course**! Day 0 is designed to get you up and running with all the essential libraries, credentials, and coding practices.

## Prerequisites & Installation

To participate in the course, make sure you have standard development environments configured of Node.js 18+ or Python 3.10+.

### 1. Clone the Starter Code
```bash
git clone https://github.com/google/intensive-agents-vibe-starter
cd intensive-agents-vibe-starter
npm install
```

### 2. Configure Your Environment Variables
Create a `.env` file at the root of your folder and insert your Gemini API key:
```env
GEMINI_API_KEY="AIzaSyYourKeyHere..."
```

## Learning Objectives
During this setup phase, you will focus on:
* Validating developer tooling and setting up secure credential variables.
* Interfacing with the `@google/genai` package for basic tokenization and connection tests.
* Creating your very first local test agent script.

## Live Playground
Ensure your console responds to the following verification check:
```bash
npm run verify-env
```
Expected output:
`✓ Base Connection Status: 200 OK. Node SDK initialized successfully.`
