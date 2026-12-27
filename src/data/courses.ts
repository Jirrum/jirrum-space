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

export const upcoming = [
  {
    id: 'documents',
    topic: 'Python and Gemini',
    color: 'sky',
    title: 'Chat with your documents',
    text: 'Build a bot that answers questions from your own PDFs and notes, and learn how AI finds the right page before it replies.',
  },
] as const;

export const later = [
  {
    title: 'AI agent with tools',
    text: 'A bot that can use tools, like a calculator or your files, to get things done.',
  },
  { title: 'Data with Python', text: 'Clean up a real dataset and turn it into charts.' },
  { title: 'Your first ML model', text: 'Train a model that predicts something, like prices or spam.' },
  { title: 'Neural networks with PyTorch', text: 'Build an image classifier and learn how deep learning works.' },
  { title: 'Ship it', text: 'Put a model or bot online, so other people can use it.' },
] as const;
