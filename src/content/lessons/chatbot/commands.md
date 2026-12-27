---
title: Commands
order: 6
summary: Add /help, /reset and /exit, write your first function, and move Pixel's personality into its own file.
audience: Anyone who finished the previous lesson
minutes: 20
needs:
  - Your gemini-chatbot folder with 04-personality
  - The virtual environment turned on, with (.venv) showing
---

In this lesson Pixel learns three commands:

| Command | What it does |
| --- | --- |
| `/help` | Lists the commands |
| `/reset` | Forgets the conversation and starts fresh |
| `/exit` | Stops the chat |

## Let’s build

### 1. Create the folder and files

```bash terminal
mkdir 05-commands
cp 04-personality/chat.py 05-commands/chat.py
touch 05-commands/bot.py
```

This lesson has two files. `bot.py` holds **who the bot is**, and `chat.py` holds **how the chat works**. To make a different bot, you only edit `bot.py`.

### 2. Move the personality to `bot.py`

Type this into `05-commands/bot.py`:

```python bot.py
BOT_NAME = "Pixel"

PERSONALITY = """
You are Pixel, a friendly study buddy for people learning to code.
Explain things in simple words, like talking to a beginner.
Keep replies short: three sentences or fewer.
Be encouraging, and never use emoji.
"""
```

### 3. Add the commands

Change `05-commands/chat.py` to this:

```python chat.py
import os

from dotenv import load_dotenv
from google import genai
from google.genai import types

from bot import BOT_NAME, PERSONALITY

load_dotenv()

client = genai.Client(api_key=os.environ["GEMINI_API_KEY"])

HELP = """Commands:
  /help   show this list
  /reset  start a new conversation
  /exit   stop the chat"""


def new_chat():
    return client.chats.create(
        model="gemini-3.5-flash-lite",
        config=types.GenerateContentConfig(
            system_instruction=PERSONALITY,
        ),
    )


chat = new_chat()

print(f"Chat with {BOT_NAME}. Type /help for commands.")

while True:
    message = input("You: ").strip()

    if message == "":
        continue

    if message == "/exit":
        print(f"{BOT_NAME}: Bye!")
        break

    if message == "/help":
        print(HELP)
        continue

    if message == "/reset":
        chat = new_chat()
        print(f"{BOT_NAME}: Fresh start! What's on your mind?")
        continue

    if message.startswith("/"):
        print(f"Unknown command: {message}. Type /help for commands.")
        continue

    reply = chat.send_message(message)

    print(f"{BOT_NAME}:", reply.text)
```

- `from bot import BOT_NAME, PERSONALITY` loads the two values from `bot.py`. Python looks for `bot.py` in the same folder as `chat.py`, so keep them together.
- `def new_chat():` creates a **function**: a named block of code you can run whenever you need it. `return` is what it gives back, here a new, empty chat with Pixel’s personality.
- `chat = new_chat()` runs the function. The `()` is what runs it. Two places need a new chat, the start and `/reset`, so the setup is written once.
- `/reset` replaces the chat with a new one, so the old history is thrown away.
- `message.startswith("/")` catches any other message that starts with `/`, like a typo, so it isn’t sent to Gemini.
- Each command ends with `continue`, which goes back to `You:`.

The order matters: Python checks the `if` lines from top to bottom, and the first match wins. The real commands come **before** `startswith("/")`, or they would all count as unknown.

### 4. Run it

```bash terminal
python 05-commands/chat.py
```

A `__pycache__` folder appears inside `05-commands`. Python creates it when one file imports another, to load faster next time. You can ignore it.

:::check
Try every command, and use your name to test `/reset`:

```text
You: /help
Commands:
  /help   show this list
  /reset  start a new conversation
  /exit   stop the chat
You: Hi, my name is Jirrum
Pixel: It is great to meet you, Jirrum. I am Pixel, and I am so excited to help you learn how to code. What would you like to build or learn about today?
You: What is my name?
Pixel: Your name is Jirrum! You just told me when you introduced yourself a moment ago.
You: /reset
Pixel: Fresh start! What's on your mind?
You: What is my name?
Pixel: I do not know your name yet, since we just met! Would you like to tell me what I should call you?
You: /oops
Unknown command: /oops. Type /help for commands.
You: /exit
Pixel: Bye!
```
:::

:::own
- Add a `/name` command that prints the bot’s name.
- Make `/help` show the bot’s name in its first line.
:::

## What you learned

- Splitting code into files keeps each one easy to read.
- A function lets you write code once and use it in several places.
- The order of `if` checks decides which one wins.

[See the finished code for this lesson on GitHub](https://github.com/Jirrum/gemini-chatbot/tree/main/05-commands).
