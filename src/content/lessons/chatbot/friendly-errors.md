---
title: Friendly errors
order: 7
summary: Show short, clear messages instead of crashing when the key is missing, the internet is down or Gemini says no.
audience: Anyone who finished the previous lesson
minutes: 20
needs:
  - Your gemini-chatbot folder with 05-commands
  - The virtual environment turned on, with (.venv) showing
---

When something goes wrong, Pixel crashes with a long red error. In this lesson it prints a short, clear message instead, and keeps chatting when it can.

| Problem | What Pixel does |
| --- | --- |
| No key in `.env` | Stops at the start and explains how to add it |
| Wrong key | Says the key wasn’t accepted |
| No internet | Asks you to check your connection |
| Too many messages (error 429) | Asks you to wait a minute |
| Model not found (error 404) | Asks you to check the model name |
| Google’s servers having trouble (error 500 or higher) | Asks you to try again in a moment |

## Let’s build

### 1. Copy the last lesson

```bash terminal
mkdir 06-friendly-errors
cp 05-commands/bot.py 05-commands/chat.py 06-friendly-errors/
```

`cp` can copy several files at once: list them all, with the folder they go into last.

### 2. Catch the errors

Change `06-friendly-errors/chat.py` to this:

```python chat.py
import os
import sys

from dotenv import load_dotenv
from google import genai
from google.genai import errors, types

from bot import BOT_NAME, PERSONALITY

load_dotenv()

api_key = os.environ.get("GEMINI_API_KEY")

if not api_key:
    sys.exit("No API key found. Copy .env.example to .env and put your key in it.")

client = genai.Client(api_key=api_key)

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


def explain(error):
    if "API key" in str(error):
        return "Gemini didn't accept the API key. Check the key in your .env file."
    if error.code == 429:
        return "Too many messages for now. Wait a minute, then try again."
    if error.code == 404:
        return "Gemini couldn't find the model. Check the model name in chat.py."
    if error.code >= 500:
        return "Gemini is having trouble right now. Try again in a moment."
    return f"Something went wrong with Gemini (error {error.code}). Try again."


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

    try:
        reply = chat.send_message(message)
    except errors.APIError as error:
        print(f"{BOT_NAME}: {explain(error)}")
        continue
    except Exception as error:
        print(f"{BOT_NAME}: I couldn't reach Gemini. Check your internet connection. ({type(error).__name__})")
        continue

    print(f"{BOT_NAME}:", reply.text)
```

**Checking the key before starting:**

- `os.environ.get("GEMINI_API_KEY")` gets the key, but gives back `None` (nothing) instead of crashing when it’s missing.
- `if not api_key:` is true when the key is missing or empty.
- `sys.exit("...")` prints the message and stops the program. Without a key, nothing else can work.

**Turning an error into a sentence:**

- `explain(error)` gives back a plain sentence for each kind of error.
- `error.code` is the error’s number: 404 means “not found”, 429 means “too many requests”, and 500 or higher means a problem on Google’s side.
- `"API key" in str(error)` checks the error’s text for the words “API key”. Google returns a wrong key as error 400, a number it also uses for other problems, so the text is the reliable sign.

**Catching errors:**

- `try:` runs the code under it. If it raises an error, Python jumps to the matching `except` instead of crashing.
- `except errors.APIError` catches errors that came **back from Google**.
- `except Exception` catches anything else, which here is almost always no connection. It adds the error’s name, like `ConnectError`, as a clue.
- `Exception` matches every error, so it has to come last. If it came first, the friendly messages from `explain` would never show.

A message that fails isn’t saved in the history, so trying again doesn’t send it twice.

### 3. Test each error

Writing `NAME=value` before a command sets that variable **for that one command only**, so you can test without touching `.env`:

```bash terminal
GEMINI_API_KEY= python 06-friendly-errors/chat.py
```

There’s nothing after the `=`, so the key is empty.

```bash terminal
GEMINI_API_KEY=wrong python 06-friendly-errors/chat.py
```

Here the key is the word `wrong`. Say `hi`, then `/exit`.

:::check
With no key, the program stops at once:

```text
No API key found. Copy .env.example to .env and put your key in it.
```

With a wrong key, the chat starts, because only Google can tell a key is wrong, and the problem shows when you send a message:

```text
You: hi
Pixel: Gemini didn't accept the API key. Check the key in your .env file.
```

To test no internet, run it normally, turn off your Wi-Fi and say `hi`:

```text
You: hi
Pixel: I couldn't reach Gemini. Check your internet connection. (ConnectError)
```

Turn the Wi-Fi back on, and Pixel answers normally again.
:::

:::own
- Make the messages sound more like Pixel.
- Catch **Ctrl+C**, which stops the program with a long error, and print `Bye!` instead. Search “python KeyboardInterrupt” to learn how.
:::

## What you learned

- `try` and `except` turn crashes into messages you choose.
- Check what you can yourself, like a missing key, before asking Google.
- The order of `except` lines matters, like the order of `if` lines.

[See the finished code for this lesson on GitHub](https://github.com/Jirrum/gemini-chatbot/tree/main/06-friendly-errors).

## You built Pixel

Pixel chats, remembers, has a personality, understands commands and handles errors. Change its name and rules in `bot.py`, and you have a brand-new bot.
