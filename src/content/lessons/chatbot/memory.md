---
title: Memory
order: 4
summary: Give the chat a memory, so Gemini remembers the whole conversation while the program runs.
audience: Anyone who finished the previous lesson
minutes: 15
needs:
  - Your gemini-chatbot folder with 02-chat-loop
  - The virtual environment turned on, with (.venv) showing
---

## Why Gemini forgets

Gemini keeps nothing between calls. To remember, your program has to send the **earlier messages too**, every time.

You could keep that list yourself, but `google-genai` has a tool for it: a **chat**. It stores every message you send and every reply, and sends all of them along with each new message.

## Let’s build

### 1. Copy the last lesson

```bash terminal
mkdir 03-memory
cp 02-chat-loop/chat.py 03-memory/chat.py
```

`cp` **copies** a file: first the file to copy, then where the copy goes. Most of the code stays the same, so you only change two parts.

### 2. Start a chat

In `03-memory/chat.py`, add this line under the `client = ...` line:

```python chat.py
chat = client.chats.create(model="gemini-3.5-flash-lite")
```

### 3. Send messages through the chat

Inside the loop, replace these four lines:

```python chat.py
    reply = client.models.generate_content(
        model="gemini-3.5-flash-lite",
        contents=message,
    )
```

with this one:

```python chat.py
    reply = chat.send_message(message)
```

The whole file now looks like this:

```python chat.py
import os

from dotenv import load_dotenv
from google import genai

load_dotenv()

client = genai.Client(api_key=os.environ["GEMINI_API_KEY"])

chat = client.chats.create(model="gemini-3.5-flash-lite")

print("Chat with Gemini. Type /exit to stop.")

while True:
    message = input("You: ").strip()

    if message == "":
        continue

    if message == "/exit":
        print("Bye!")
        break

    reply = chat.send_message(message)

    print("Gemini:", reply.text)
```

- `client.chats.create(model=...)` starts a conversation that remembers. The model is chosen once, here.
- `chat.send_message(message)` adds your message to the conversation and sends **all of it** to Gemini. The reply is added too.

`chat = ...` goes **before** the loop. Inside the loop, a new, empty chat would start every round, and Gemini would forget again.

### 4. Run it

```bash terminal
python 03-memory/chat.py
```

:::check
Try the same conversation as last time:

```text
You: Hi, my name is Jirrum
Gemini: Hi Jirrum! It's nice to meet you. How can I help you today?
You: What is my name?
Gemini: Your name is Jirrum!
```

Now type `/exit`, run the program again, and ask `What is my name?` straight away. Gemini doesn’t know. The chat lives in the computer’s memory while the program runs, so it’s gone when the program ends.
:::

## What you sent each time

The chat’s **history** grows by two with each round: your message and Gemini’s reply.

| Round | You typed | What the chat sent to Gemini |
| --- | --- | --- |
| 1 | Hi, my name is Jirrum | Your message |
| 2 | What is my name? | Your first message, Gemini’s first reply, and your new message |

In round 2, Gemini could read your name in the first message. A long chat sends more text each time, so it uses up the free tier’s limits sooner.

## What you learned

- A chat keeps the history and sends all of it with each message.
- Where you create something matters: before the loop, it lasts the whole program.
- The history lasts only while the program runs.

[See the finished code for this lesson on GitHub](https://github.com/Jirrum/gemini-chatbot/tree/main/03-memory).
