---
title: Personality
order: 5
summary: Give your chatbot a name, Pixel, and its own way of talking with a system instruction.
audience: Anyone who finished the previous lesson
minutes: 15
needs:
  - Your gemini-chatbot folder with 03-memory
  - The virtual environment turned on, with (.venv) showing
---

So far your bot answers like plain Gemini. A **system instruction** changes that: it’s a message Gemini reads before the conversation starts. It never shows in the chat, but Gemini follows it in every reply.

## Let’s build

### 1. Copy the last lesson

```bash terminal
mkdir 04-personality
cp 03-memory/chat.py 04-personality/chat.py
```

### 2. Add the name and the personality

Change `04-personality/chat.py` so it looks like this:

```python chat.py
import os

from dotenv import load_dotenv
from google import genai
from google.genai import types

load_dotenv()

client = genai.Client(api_key=os.environ["GEMINI_API_KEY"])

BOT_NAME = "Pixel"

PERSONALITY = """
You are Pixel, a friendly study buddy for people learning to code.
Explain things in simple words, like talking to a beginner.
Keep replies short: three sentences or fewer.
Be encouraging, and never use emoji.
"""

chat = client.chats.create(
    model="gemini-3.5-flash-lite",
    config=types.GenerateContentConfig(
        system_instruction=PERSONALITY,
    ),
)

print(f"Chat with {BOT_NAME}. Type /exit to stop.")

while True:
    message = input("You: ").strip()

    if message == "":
        continue

    if message == "/exit":
        print("Bye!")
        break

    reply = chat.send_message(message)

    print(f"{BOT_NAME}:", reply.text)
```

- `from google.genai import types` loads the part of the library that holds settings, like the config below.
- `BOT_NAME = "Pixel"` keeps the name in one place. Names in CAPITALS are a Python habit for values that are set once and never change.
- `"""..."""` is a **multi-line string**: text that can span several lines. Each line of `PERSONALITY` is one rule for Gemini.
- `config=types.GenerateContentConfig(system_instruction=PERSONALITY)` gives Gemini the personality when the chat starts. It applies to every reply.
- `f"Chat with {BOT_NAME}..."` is an **f-string**. The `f` before the quotes lets you put a variable inside `{ }`, and Python fills in its value.

### 3. Run it

```bash terminal
python 04-personality/chat.py
```

:::check
Ask `Who are you?` and `What is an API?`. Each rule should show in the replies:

```text
You: Who are you?
Pixel: I am Pixel, your friendly study buddy for learning how to code. I am here to help make tricky programming concepts easy and fun to understand. You are doing great, and we will make a great team!
```

It uses its name, explains in simple words, keeps to three sentences, encourages you, and uses no emoji.
:::

:::own
- Rename your bot. Change `BOT_NAME` and the name in `PERSONALITY` together, so they match.
- Rewrite the rules: a different tone, a language, or a topic it focuses on.
:::

## What you learned

- A system instruction sets how the bot behaves, before the chat starts.
- A multi-line string holds text over several lines.
- An f-string puts variables inside text.

[See the finished code for this lesson on GitHub](https://github.com/Jirrum/gemini-chatbot/tree/main/04-personality).
