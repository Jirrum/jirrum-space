import chatWithPixel from '../assets/images/courses/chat-with-pixel.png';

export const courses = [
  {
    id: 'chatbot',
    topic: 'Python and Gemini',
    level: 'Beginner',
    icon: 'heroicons:chat-bubble-left-right',
    color: 'emerald',
    image: chatWithPixel,
    title: 'Chat with Pixel',
    text: 'Build Pixel, your own AI chatbot in Python, powered by Google’s Gemini: it remembers, has a personality and understands commands.',
  },
] as const;
