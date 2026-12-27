---
title: Get ready
order: 1
summary: Install the tools, set up the project folder with its own libraries, and get a free Gemini API key.
audience: Anyone, no experience needed
minutes: 30
needs:
  - A computer with Windows, macOS or Linux
  - An internet connection
  - A Google account, for the free API key
---

## Let’s build

### 1. Install the tools

You need three free tools:

- **VS Code**, the editor where you write the code
- **Git**, which on Windows comes with **Git Bash**, the terminal you type the commands in
- **Python**, the programming language

Install them in that order. My journal shows every screen of the installers, with the boxes to tick: [Installing the tools](https://github.com/Jirrum/gemini-chatbot/blob/main/docs/journal/installing-the-tools.md). On Windows, make sure **Add python.exe to PATH** is checked in the Python installer:

![The Python installer, with the Add python.exe to PATH box checked at the bottom](../../../assets/images/courses/chatbot/python-add-to-path.png)

Then open VS Code, open a terminal with **Terminal → New Terminal**, choose **Git Bash** as the terminal, and check all three:

```bash terminal
code --version
git --version
python --version
```

Each command should print a version number.

### 2. Create the project folder

```bash terminal
mkdir gemini-chatbot
cd gemini-chatbot
code .
```

`mkdir` creates the folder, `cd` goes into it, and `code .` opens it in VS Code. Open a new terminal in that window, so the commands run inside your project.

### 3. Create a virtual environment

A **virtual environment** is a private folder of libraries for this project only, so it never mixes with your other Python projects.

```bash terminal
python -m venv .venv
source .venv/Scripts/activate
```

The first line creates the environment in a folder called `.venv`. The second turns it on. You know it’s on when `(.venv)` shows above or before your prompt. Turn it on again each time you open a new terminal.

If VS Code offers to create an environment for you, close that message: you just made one.

![The VS Code message offering to create a virtual environment, with its Create button](../../../assets/images/courses/chatbot/vscode-create-environment-popup.png)

### 4. Install the two libraries

```bash terminal
pip install google-genai python-dotenv
```

- `google-genai` is Google’s official library for talking to Gemini.
- `python-dotenv` reads your API key from a file, so the key never sits in your code.

### 5. Tell VS Code to use the environment

Press **Ctrl+Shift+P**, type **Python: Select Interpreter**, and pick the one that shows `.venv`. If it isn’t in the list, choose **Enter interpreter path → Find**, and pick `.venv\Scripts\python`:

![The file picker open at gemini-chatbot, .venv, Scripts, with the python file selected](../../../assets/images/courses/chatbot/vscode-find-venv-python.png)

Without this, VS Code underlines your imports in yellow, because it looks for the libraries in the wrong place.

### 6. Get your API key

An **API key** is a password that lets your program use Gemini.

1. Go to [Google AI Studio](https://aistudio.google.com) and sign in with your Google account.
2. Open **Get API key**, then **Create API key**.
3. Give the key a name, like `gemini-chatbot`, keep the default project, and click **Create key**:

![The Create a new key window in Google AI Studio, with the name gemini-chatbot and the Create key button](../../../assets/images/courses/chatbot/ai-studio-create-key.png)

Then open the key to see its details, and click **Copy key**:

![The API key details window, with the key blurred and the Copy key button at the bottom right](../../../assets/images/courses/chatbot/ai-studio-key-details.png)

### 7. Keep the key in a `.env` file

In VS Code, create a file called `.env` in the `gemini-chatbot` folder, with one line:

```text .env
GEMINI_API_KEY=paste-your-key-here
```

Put your real key after the `=`, with no spaces and no quotes, and save.

Then create a second file called `.env.example`, with the same line but no real key:

```text .env.example
GEMINI_API_KEY=your-key-here
```

`.env.example` shows anyone using your project which settings they need, without sharing your key.

Treat this key like a password. Never put it in your code, a screenshot or a message. If it ever leaks, delete it in Google AI Studio and create a new one.

:::note[Using Git?]
If you save this project with Git, create a file called `.gitignore` first, with these lines, so Git never saves your key or the environment:

```text .gitignore
.env
.venv
__pycache__
```
:::

:::note[Using macOS or Linux?]
Use the normal Terminal app instead of Git Bash. Type `python3` wherever a lesson says `python`, and turn the environment on with `source .venv/bin/activate`.
:::

:::check
In the terminal, with `(.venv)` showing:

```bash terminal
pip list
```

You should see `google-genai` and `python-dotenv` in the list. Your `gemini-chatbot` folder should have a `.venv` folder and the `.env` and `.env.example` files.
:::

## What you learned

- VS Code, Git Bash and Python are the three tools for this course.
- A virtual environment keeps each project’s libraries apart.
- An API key lets your program use Gemini, and it lives in `.env`, never in your code.
