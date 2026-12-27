---
title: Hello, Gemini
order: 2
summary: Write your first program that sends one message to Gemini and prints the reply.
audience: Anyone who finished the previous lesson
minutes: 15
needs:
  - Your gemini-chatbot folder from the previous lesson
  - The virtual environment turned on, with (.venv) showing
---

## Let’s build

### 1. Create the lesson folder

```bash terminal
mkdir 01-hello-gemini
touch 01-hello-gemini/chat.py
```

Each lesson gets its own numbered folder. `touch` creates an empty file, and `.py` tells the computer it’s Python.

### 2. Write the program

Type this into `01-hello-gemini/chat.py`, then save it. Put your own name in the message:

```python chat.py
import os

from dotenv import load_dotenv
from google import genai

load_dotenv()

client = genai.Client(api_key=os.environ["GEMINI_API_KEY"])

reply = client.models.generate_content(
    model="gemini-3.5-flash-lite",
    contents="Hi! I'm Jirrum. Say hello to me in one sentence.",
)

print(reply.text)
```

**Loading the tools:**

- `import os` loads a part of Python that reads **environment variables**: settings a program can read, like your key.
- `from dotenv import load_dotenv` loads the function that reads `.env`.
- `from google import genai` loads Google’s Gemini library.

**Getting the key:**

- `load_dotenv()` reads `.env`, so `GEMINI_API_KEY` exists for your program.
- `os.environ["GEMINI_API_KEY"]` gets the key by its name.

**Talking to Gemini:**

- `genai.Client(api_key=...)` creates a **client**: the object that talks to Gemini for you, using your key.
- `client.models.generate_content(...)` sends one message and waits for the reply. `model=` picks which Gemini model answers, and `contents=` is your message.
- `print(reply.text)` shows the reply. `reply` holds more than the text, so `.text` takes only the answer.

### 3. Run it

Run it from the `gemini-chatbot` folder, because that’s where `.env` is:

```bash terminal
python 01-hello-gemini/chat.py
```

:::check
Gemini greets you by name, something like:

```text
Hello Jirrum, it's great to meet you!
```

Gemini writes a new reply each time, so yours will be a little different.

If you see a long error, read the **last line first**. `404 NOT_FOUND` means the model name was retired: the message usually names the one to use instead, so put that in `model=`. An error that mentions the API key means the key in `.env` is wrong or missing.
:::

:::own
- Change the message to ask Gemini something else, like a joke or a fun fact.
- Change your name in the message and run it again.
:::

## What you learned

- A program uses an API by sending a request and reading the reply.
- The client holds your key and talks to Gemini for you.
- With a Python error, the last line tells you what went wrong.

[See the finished code for this lesson on GitHub](https://github.com/Jirrum/gemini-chatbot/tree/main/01-hello-gemini).
