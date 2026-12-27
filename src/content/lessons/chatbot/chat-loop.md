---
title: The chat loop
order: 3
summary: Keep the conversation going until you type /exit, and find out why Gemini forgets what you said.
audience: Anyone who finished the previous lesson
minutes: 15
needs:
  - Your gemini-chatbot folder with 01-hello-gemini
  - The virtual environment turned on, with (.venv) showing
---

## Let’s build

### 1. Create the lesson folder

```bash terminal
mkdir 02-chat-loop
touch 02-chat-loop/chat.py
```

### 2. Write the program

Type this into `02-chat-loop/chat.py`:

```python chat.py
import os

from dotenv import load_dotenv
from google import genai

load_dotenv()

client = genai.Client(api_key=os.environ["GEMINI_API_KEY"])

print("Chat with Gemini. Type /exit to stop.")

while True:
    message = input("You: ").strip()

    if message == "":
        continue

    if message == "/exit":
        print("Bye!")
        break

    reply = client.models.generate_content(
        model="gemini-3.5-flash-lite",
        contents=message,
    )

    print("Gemini:", reply.text)
```

The top half is the same as in the last lesson. The new parts:

- `while True:` repeats the indented lines under it forever. Only a `break` can stop it.
- In Python, the **indentation**, the spaces at the start of a line, decides what’s inside the loop. Use 4 spaces for each level. VS Code adds them when you press Tab.
- `input("You: ")` shows `You: `, waits for you to type and press Enter, and gives back what you typed.
- `.strip()` removes spaces at the start and end, so ` /exit ` still counts as `/exit`.
- `if message == "":` is true when you press Enter without typing. `==` asks “is it equal to?”, while a single `=` stores a value.
- `continue` skips the rest of this round and goes back to `You:`.
- `break` leaves the loop, so the program ends.
- `contents=message` sends what you typed, instead of a fixed sentence.

### 3. Run it

```bash terminal
python 02-chat-loop/chat.py
```

:::check
Try this exact conversation:

```text
Chat with Gemini. Type /exit to stop.
You: Hi, my name is Jirrum
Gemini: Hi Jirrum! It's nice to meet you. How can I help you today?
You: What is my name?
Gemini: I don't know your name because you haven't told me yet! What would you like me to call you?
You: /exit
Bye!
```

Gemini forgets your name one message later. Your code isn’t broken: each round sends only the newest message, so Gemini never sees what you said before. You’ll fix that in the next lesson.
:::

:::own
- Change `/exit` to another word, like `/bye`. Remember to change it in the welcome message too.
- Make the welcome message friendlier.
:::

## What you learned

- `while True` with `break` and `continue` makes a loop you control.
- `input` reads what the user types.
- Each call to `generate_content` stands alone, so Gemini doesn’t remember earlier messages.

[See the finished code for this lesson on GitHub](https://github.com/Jirrum/gemini-chatbot/tree/main/02-chat-loop).
