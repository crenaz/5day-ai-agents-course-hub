# **Day 0: Getting Started (Environment Setup)**
---
Welcome to the _*5-Days of AI Agents Intensive Course*!_  Day 0 is designed to get you up and running with all the essential libraries, credentials, and coding practices.
---
---
## **Prerequisites & Installation**
---
To participate in the course, make sure you have standard development environments configured; GoLang, Node.js 18+ or Python 3.10+. Also, sign up for a [Kaggle](https://www.kaggle.com/) account and an [AI Studio](https://aistudio.google.com/) account and ensure you can generate an [API key](https://aistudio.google.com/app/api-keys). 
---
---
### **1. Download and install:**
* • [Antigravity 2.0](https://antigravity.google/product/antigravity-2)
* • [Antigravity IDE](https://antigravity.google/product/antigravity-ide)
* • [Antigravity CLI](https://antigravity.google/product/antigravity-cli)
---
---
### 2. Configure Your Environment Variables
Create a `.env` file at the root of your folder and insert your Gemini API key:
```env
GEMINI_API_KEY="AIzaSyYourKeyHere..."
```
---
---
---
## Learning Objectives
During this setup phase, you will focus on:
* • Validating developer tooling and setting up secure credential variables.
* • Interfacing with the `@google/genai` package for basic tokenization and connection tests.
* • Creating your very first local test agent script.
---
---
## Live Playground
Ensure your CLI console responds to the following verification check:
```bash
agy --version
```
---
---
Expected output:

`✓ Base Connection Status: 200 OK. Node SDK initialized successfully.`
