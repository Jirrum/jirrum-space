---
name: OEE Charge System
type: IoT
summary: Switches devices from a web page, by hand or on a schedule.
image: ../../assets/images/projects/oee-charge-system.jpg
order: 2
year: 2024
tools: [ESP8266, Arduino, 4-channel relay module, LCD screen]
---

## What it is

A smart power control box built around an ESP8266 microcontroller. The board runs its own small web page, and from there I turn electrical devices on and off, by hand or on a schedule with a countdown.

## What’s inside

- **An ESP8266 board** runs the system and the web page.
- **A 4-channel relay module** switches high-voltage devices and appliances on and off.
- **An LCD screen** shows the system status and messages, like “OEE SYSTEM, CHARGING ON”.
- **An exhaust fan** keeps everything cool.

## How I built it

I started from scratch, learning as I went with Arduino, and it took me about half a month.

First I wired everything on a breadboard to test it before it went into a case:

![The parts wired on a breadboard for testing: the ESP8266 board, the LCD screen, the fan and the 4-channel relay module](../../assets/images/projects/oee-charge-system-breadboard.png)

It had to handle high-voltage loads reliably, so I tried different relay modules to make sure the power got through, and different fan setups to stop it overheating.

Then I moved it into the case. I placed the parts so heat can escape and the wires stay tidy:

![Inside the case: the ESP8266 board on a stand, with the fan above it](../../assets/images/projects/oee-charge-system-inside.png)
