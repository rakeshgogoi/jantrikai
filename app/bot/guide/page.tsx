import type { Metadata } from 'next';
import Link from 'next/link';
import type { LucideIcon } from 'lucide-react';
import {
  MessageSquareText,
  BookOpen,
  Languages,
  Gamepad2,
  Mic,
  Volume2,
  ImageIcon,
  FileText,
  Smartphone,
  Terminal,
  Lightbulb,
  Layers,
  HelpCircle,
  Cpu,
  User,
  PhoneCall,
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  Search,
  Palette,
  Newspaper,
} from 'lucide-react';
import GuideTOC, { type TocItem } from '@/components/GuideTOC';
import FAQItem from '@/components/FAQItem';

const ACCENT = 'emerald' as const;

export const metadata: Metadata = {
  title: 'Jantra Bot User Guide - Complete product documentation',
  description:
    'The complete Jantra Bot user guide: Assistant and Play modes, 10 languages plus Auto mode, voice input and spoken replies (Listen), creating and editing pictures, image & document understanding, live news, tap-to-use buttons, Android app, tips, use cases, FAQs, and technical specifications.',
  alternates: { canonical: '/bot/guide/' },
  openGraph: {
    title: 'Jantra Bot User Guide - Complete product documentation',
    description:
      'Every mode, button, language, file type, and tip for using Jantra Bot inside WhatsApp - plus the Android app.',
    url: '/bot/guide/',
    type: 'article',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Jantra Bot User Guide',
    description:
      'Every mode, button, language, file type, and tip for using Jantra Bot inside WhatsApp - plus the Android app.',
  },
};

const toc: TocItem[] = [
  { n: 1, id: 'introduction', title: 'Introduction', sub: "What Jantra Bot is and who it's for" },
  { n: 2, id: 'key-features', title: 'Key Features', sub: 'Eleven core capabilities at a glance' },
  { n: 3, id: 'getting-started', title: 'Getting Started', sub: 'Up and running in 30 seconds' },
  { n: 4, id: 'modes', title: 'User Guide - Modes', sub: 'Assistant and Play explained' },
  { n: 5, id: 'languages', title: 'Supported Languages', sub: '10 languages plus Auto mode' },
  { n: 6, id: 'voice', title: 'Voice & Listen', sub: 'Voice notes in, spoken replies out' },
  { n: 7, id: 'images', title: 'Pictures, Documents & Chats', sub: 'Make pictures, read photos, PDFs and chat exports' },
  { n: 8, id: 'buttons', title: 'Menus & Buttons', sub: 'Everything is one tap away' },
  { n: 9, id: 'tips', title: 'Tips & Tricks', sub: 'Power-user advice' },
  { n: 10, id: 'use-cases', title: 'Use Cases', sub: 'Real-world scenarios' },
  { n: 11, id: 'faqs', title: 'FAQs', sub: 'Frequently asked questions' },
  { n: 12, id: 'specs', title: 'Technical Specifications', sub: 'Architecture & tech stack' },
  { n: 13, id: 'developer', title: 'About the Developer', sub: 'Rakesh Gogoi & Coding Ryder' },
  { n: 14, id: 'contact', title: 'Contact & Feedback', sub: 'How to reach us' },
];

const heroStats = [
  { label: 'Languages', value: '10' },
  { label: 'Modes', value: '2' },
  { label: 'Setup', value: 'None' },
  { label: 'Price', value: 'Free' },
];

const audiences = [
  {
    label: 'Learners & students',
    body:
      'Instant explanations, definitions, and study help - homework support in your own language without flipping a dictionary.',
  },
  {
    label: 'Working professionals',
    body:
      'Quick research, translations, draft emails, summarise documents, and AI-powered advice on the go - without leaving WhatsApp.',
  },
  {
    label: 'First-time AI users',
    body:
      'No tech skills needed. If you can send a WhatsApp message, you can use Jantra Bot. No login. No app store.',
  },
  {
    label: 'Regional language users',
    body:
      'Ask in Assamese, Kannada, Bengali, Tamil, Hindi, Odia, or Malayalam - or mix scripts freely. Replies come back in your chosen tongue - or pick Auto and the bot answers in whatever language you write.',
  },
  {
    label: 'Voice-first users',
    body:
      'Too tired to type? Just hold the mic in WhatsApp and speak - Jantra Bot transcribes Indian languages accurately and replies in text.',
  },
];

const features = [
  {
    icon: MessageSquareText,
    title: 'Universal AI Assistant',
    body:
      'Ask anything - general knowledge, science, history, advice, creative writing, coding help, and more. Jantra Bot handles open-ended conversations just like a knowledgeable friend would.',
  },
  {
    icon: Languages,
    title: '10 Languages',
    body:
      'Supports Assamese, Kannada, Hindi, Bengali, Tamil, Odia, Malayalam, English, Punjabi and Nepali. Type in the native script or in English letters. By default (🌐 Auto) the bot replies in whatever language you write - always in that language\'s own script. Want a fixed language? Tap 🌐 Set Reply Language under any reply.',
  },
  {
    icon: CheckCircle2,
    title: 'WhatsApp Native',
    body:
      'Zero setup. No downloads, no logins, no separate account. Works directly inside the WhatsApp app on any smartphone - Android, iOS, or web. A companion Jantra Bot app is also available on Android, with iOS coming soon.',
  },
  {
    icon: Layers,
    title: 'Context-Aware Memory',
    body:
      'Jantra Bot remembers your recent conversation in Assistant mode so follow-up questions always make sense, just like talking to a person. Clear it any time: tap 🏠 Main Menu → 🗑️ Clear Chat History.',
  },
  {
    icon: Mic,
    title: 'Voice Note Support',
    body:
      'Send a voice note instead of typing. Jantra Bot transcribes it using Sarvam AI (purpose-built for Indian languages) and responds in your chosen language.',
  },
  {
    icon: Volume2,
    title: 'Listen - Spoken Replies',
    body:
      "Tap the 🔊 Listen button under any answer to hear it read aloud, in your chosen language. Assamese uses ElevenLabs for natural voice; other languages use Sarvam AI's text-to-speech.",
  },
  {
    icon: ImageIcon,
    title: 'Image Understanding',
    body:
      "Send any photo - food, documents, street signs, plants, artwork - and Jantra Bot describes what it sees, in your language, powered by Google Gemini's vision AI. You can also ask follow-up questions about an image you just sent.",
  },
  {
    icon: Palette,
    title: 'Create & Edit Pictures',
    body:
      'Ask for a birthday card, a festival greeting, a shop poster, a logo or any picture - Jantra Bot makes it straight away, with your names and wishes written on it. Send a photo and ask for changes ("make the background blue", "remove the text at the top"). Up to 10 pictures a day.',
  },
  {
    icon: Newspaper,
    title: 'Live News & Answers',
    body:
      'Ask about today\'s news, prices, results or anything recent - Jantra Bot searches the web first and gives you specific, dated headlines instead of a vague summary.',
  },
  {
    icon: FileText,
    title: 'Files & Chat Exports',
    body:
      'Send a PDF, Word, PowerPoint or text file and Jantra Bot opens a quick picker: Summarize or Find in file - then keep asking follow-up questions about it for an hour. Send a WhatsApp chat export (ZIP) and summarize the whole chat - or from a specific date onward.',
  },
  {
    icon: BookOpen,
    title: 'Translations & Word Meanings',
    body:
      'Just ask in the chat - "translate this to English", "what does resilience mean?" - and get the answer in your language. No mode switching needed.',
  },
];

const gettingStarted = [
  {
    step: 'Step 1',
    title: 'Open WhatsApp',
    body: 'Open WhatsApp on your phone (iOS or Android), or on WhatsApp Web / Desktop - no installation needed.',
  },
  {
    step: 'Step 2',
    title: 'Start a chat',
    body: 'Open bot.jantrikai.com - it launches a WhatsApp chat with Jantra Bot directly.',
  },
  {
    step: 'Step 3',
    title: 'Just say hi - in any language',
    body: 'Jantra Bot first shows a one-line notice of our Terms and Privacy Policy (continuing means you agree and are 18 or older), then welcomes you and replies in whatever language you write (🌐 Auto). Want a fixed reply language? Tap 🌐 Set Reply Language under any reply.',
  },
  {
    step: 'Step 4',
    title: 'Want a game? (optional)',
    body: 'Tap 🏠 Main Menu → 🎮 Play Games for quizzes, riddles and word games. Everything else - questions, translations and word meanings - works straight away in the default Assistant mode.',
  },
  {
    step: 'Step 5',
    title: 'Start talking',
    body: "Type anything, send a voice note, or send a photo. That's it - you're in!",
  },
];

const modes = [
  {
    title: '4.1 Assistant Mode (Default)',
    body:
      'The default mode - a general-purpose AI for open-ended questions, explanations, creative writing, advice, translations and word meanings. Just type what you want in plain words; no mode switching needed. Replies are conversational, context-aware, and always in your chosen language - whatever language you type in.',
    examplesLabel: 'Example questions',
    examples: [
      '"What are the health benefits of turmeric?"',
      '"Explain machine learning in simple terms"',
      '"Write a birthday message for my friend in Assamese"',
      '"Translate to English: মই কালি স্কুললৈ নাযাওঁ"',
      '"What does serendipity mean?"',
      '"thank you k Hindi t ki koi?"',
      '"What is the latest news in Assam today?"',
      '"Make a birthday card for my sister Nitu"',
    ],
    tip: 'Tip: Name the language you want a translation in ("to Tamil", "in Hindi"). If you don\'t, Jantra Bot translates into your chosen language.',
  },
  {
    title: '4.2 Play Mode',
    body:
      'A relaxing, multilingual word-game mode. Riddles, vocabulary puzzles, and quick quizzes - perfect for unwinding or for parents to share with children. Games run in your chosen language.',
    examplesLabel: "What's inside",
    examples: [
      'Riddles and word puzzles in 10 languages',
      'Multilingual word-association games',
      'Short, snackable quizzes - play for one minute or fifteen',
    ],
  },
];

const languages = [
  { n: 1, name: 'Assamese', script: 'অসমীয়া', code: 'asm', voice: true },
  { n: 2, name: 'Kannada', script: 'ಕನ್ನಡ', code: 'kan', voice: true },
  { n: 3, name: 'Hindi', script: 'हिन्दी', code: 'hin', voice: true },
  { n: 4, name: 'Bengali', script: 'বাংলা', code: 'ben', voice: true },
  { n: 5, name: 'Tamil', script: 'தமிழ்', code: 'tam', voice: true },
  { n: 6, name: 'Odia', script: 'ଓଡ଼ିଆ', code: 'odi', voice: true },
  { n: 7, name: 'Malayalam', script: 'മലയാളം', code: 'mal', voice: true },
  { n: 8, name: 'English', script: 'English', code: 'eng', voice: true },
  { n: 9, name: 'Punjabi', script: 'ਪੰਜਾਬੀ', code: 'pan', voice: false },
  { n: 10, name: 'Nepali', script: 'नेपाली', code: 'nep', voice: false },
];

const voiceSteps = [
  { n: 1, title: 'Record', body: 'Record a voice note in WhatsApp as you normally would.' },
  {
    n: 2,
    title: 'Receive & route',
    body: 'Jantra Bot receives the audio and sends it to Sarvam AI - a speech-to-text engine built specifically for Indian languages.',
  },
  {
    n: 3,
    title: 'Understand',
    body: 'The transcription is answered by the AI language model, which generates a response in your set language.',
  },
  {
    n: 4,
    title: 'Reply (read or listen)',
    body: 'You receive the response as a text message in your chosen language. Tap the 🔊 Listen button under the reply to hear it read aloud - Assamese uses ElevenLabs, other languages use Sarvam text-to-speech.',
  },
];

const voiceTips = [
  { label: 'Quiet environment', body: 'Record in a quiet room for best accuracy.' },
  { label: 'Speak naturally', body: "Don't slow down unnaturally - speak as you normally would." },
  { label: 'Good connection', body: 'Ensure your internet connection is stable when sending audio.' },
  { label: 'Any length', body: "Short or long - there's no strict time limit on voice notes." },
  { label: 'Hear it back', body: 'Tap 🔊 Listen under any reply to play the answer as audio - great for walking, cooking, or resting your eyes.' },
  { label: 'Follow-up buttons', body: 'Replies may show quick buttons like 🔊 Listen or More details - tap them instead of retyping the same question.' },
];

const imageSteps = [
  { n: 1, title: 'Attach', body: 'Attach and send any photo from your camera roll, or take a new one - JPEG, PNG, and WEBP are all accepted.' },
  { n: 2, title: 'Pick an action', body: 'Jantra Bot replies with a 3-button picker: Read text · Describe · Ask about this. Pick one and the bot does just that.' },
  { n: 3, title: 'Analyse', body: "Google Gemini's vision AI reads the image for the action you chose - OCR, description, or your custom question." },
  { n: 4, title: 'Reply (and follow up)', body: 'You get the answer in your chosen language. For the next 60 minutes you can send follow-up questions about the same image without re-sending it - each question restarts the timer.' },
];

const imageTypes = [
  { type: 'Everyday objects', examples: 'Products, packaging, household items' },
  { type: 'Nature', examples: 'Animals, plants, flowers, landscapes' },
  { type: 'Landmarks', examples: 'Buildings, monuments, places' },
  { type: 'Documents', examples: 'Letters, forms, handwritten notes' },
  { type: 'Food', examples: 'Dishes, ingredients, recipes' },
  { type: 'Maps & diagrams', examples: 'Locations, instructions, schematics' },
  { type: 'Art & illustrations', examples: 'Paintings, drawings, posters' },
  { type: 'Charts & infographics', examples: 'Tables, graphs, data visuals' },
  { type: 'Signs & labels', examples: 'Street signs, menus, price tags' },
  { type: 'Fashion', examples: 'Clothing, accessories, styles' },
];

const createExamples = [
  { type: 'Greeting cards', examples: 'Birthday, wedding, Bihu, Diwali, Eid - with names and wishes written on' },
  { type: 'Posters & banners', examples: 'Shop sales, events, notices, service-centre banners' },
  { type: 'Logos & menu cards', examples: 'A logo for your shop, a menu card for your café' },
  { type: 'Any picture', examples: 'A view of your town, a cartoon, a wallpaper, a story illustration' },
  { type: 'Edit your photo', examples: '"Make the sky brighter", "remove the text at the top", "change it to night"' },
  { type: 'Then ask for changes', examples: '"Make the text bigger", "use red and gold", "add our address"' },
];

const fileFlows = [
  {
    kind: 'Documents (PDF, DOCX, DOC, PPTX, TXT)',
    icon: FileText,
    actions: 'Summarize · Find in file · Cancel',
    body:
      'Attach a PDF, Word doc, PowerPoint or text file in WhatsApp. Jantra Bot opens a 3-button picker - Summarize gives you the key points in your language; Find in file lets you type a question and the bot answers using the file as the source.',
  },
  {
    kind: 'WhatsApp chat exports (ZIP)',
    icon: Search,
    actions: 'Summarize all · Summarize from date · Cancel',
    body:
      'Export a WhatsApp chat (Group info → Export chat → Without media, or any chat) and send the ZIP to Jantra Bot. Summarize the whole thread, or pick a date and summarize only from that day onward.',
  },
];

const buttons = [
  { btn: '🏠 Main Menu', does: 'Shown under replies. Opens the main menu with every option below.' },
  { btn: '🌐 Set Reply Language', does: 'Shown under every reply. Pick one of 10 languages, or 🌐 Auto (the default) to reply in whatever language you write.' },
  { btn: '⚙️ Change Mode', does: 'Switch between Assistant and Play mode.' },
  { btn: '🎮 Play Games', does: 'Quizzes, riddles, word games and Hangman - with 💡 Clue, 💡 Hint and 🛑 Quit buttons while you play.' },
  { btn: '📌 My Current Settings', does: 'Shows your current language and mode.' },
  { btn: '🗑️ Clear Chat History', does: 'Clears your Assistant-mode conversation (asks you to confirm with a tap first).' },
  { btn: '❓ Help', does: 'A short guide to what Jantra Bot can do.' },
  { btn: '🔊 Listen', does: 'Hear the reply read aloud in your language.' },
  { btn: 'Follow-up buttons', does: 'Suggested next questions under answers - tap one instead of typing it.' },
]

const tips = [
  {
    title: 'Translate and look up words in the same chat',
    body: 'No need to switch anything. Ask a question, then ask "what does that word mean?" or "translate this to English" right after - Jantra Bot keeps the context.',
  },
  {
    title: 'Use voice for long queries',
    body: "Instead of typing a long question, record a voice note. It's faster, and the AI handles natural spoken language better than broken typed text.",
  },
  {
    title: 'Tap 🔊 Listen for spoken answers',
    body: 'Every reply has a Listen button under it - tap to hear the answer read aloud in your language. Perfect when you&apos;re walking, cooking, or sharing an answer with someone else.',
  },
  {
    title: 'Use the follow-up buttons',
    body: 'Replies often show quick buttons like 🔊 Listen or More details. Tapping a button is faster than retyping the question - and the bot knows exactly what you meant.',
  },
  {
    title: 'Ask about a photo you just sent',
    body: 'After sending an image or file, you have 60 minutes to ask follow-up questions about it ("what does the sign say?", "is this safe to eat?") without re-sending the picture.',
  },
  {
    title: 'Summarise a long WhatsApp chat',
    body: 'Export a chat (Group info → Export chat → Without media) and send the ZIP to Jantra Bot. Pick Summarize all, or Summarize from date to catch up from a specific day.',
  },
  {
    title: 'Ask about dates, facts and current events',
    body: 'Questions about today&apos;s date, recent events, or facts route through Google so you get an up-to-date answer, not a stale model guess.',
  },
  {
    title: 'Make a card in seconds',
    body: '"Make a Bihu greeting card for my family", "Design a poster for my shop - 20% off this week" - you get the picture straight away. Then ask for changes: "make the text bigger", "use red and gold".',
  },
  {
    title: 'Mix languages freely',
    body: "You don't have to type in your set language. Ask in English even when your language is set to Kannada - the bot will reply in Kannada regardless. Or pick 🌐 Auto to get replies in the language of each message.",
  },
  {
    title: 'Follow-up questions',
    body: '"Tell me more", "Give me an example", "Explain that differently" - the bot remembers your recent conversation in Assistant mode.',
  },
  {
    title: 'Photograph text for translation',
    body: 'Take a photo of a sign, menu, or document and tap "Read text" in the picker to get the text extracted, then ask for a translation.',
  },
  {
    title: 'Check your setup with one tap',
    body: 'If something seems off, tap 🏠 Main Menu → 📌 My Current Settings to see your current language and mode at a glance.',
  },
  {
    title: 'Type in English letters if it is easier',
    body: 'You can type your language in English letters - for example "ajir botor kenekua" - and Jantra Bot understands it and replies in your chosen language.',
  },
  {
    title: 'Ask for structured output',
    body: '"Give me a bullet-point list", "Summarise in 3 lines", "Give me a table comparing X and Y" - the bot formats its output based on your instruction.',
  },
  {
    title: 'Ask for code in a message',
    body: 'If you ask for code, the bot sends the real code in its own message (not just a summary), so you can copy-paste it straight into your editor.',
  },
];

const useCases = [
  { scenario: 'Student studying for exams', help: 'Ask the meaning of tough English words in Assamese, then ask for chemistry explanations in your language - all in the same chat.' },
  { scenario: 'Understanding a medical report', help: 'Photograph the report and ask "What does this mean?" - get a plain-language explanation, no medical jargon.' },
  { scenario: 'Shopping at a new market', help: 'Photograph an unfamiliar label and instantly know what it says, in your language.' },
  { scenario: 'Travel assistant', help: 'Ask for local food recommendations, cultural tips, or translate phrases you need at a local shop.' },
  { scenario: 'Professional writing help', help: 'Draft formal emails, summarise documents, or suggest phrasing for tricky situations in any supported language.' },
  { scenario: 'Helping kids learn', help: "Parents can ask for children's stories, rhymes, or simple explanations in the languages kids are comfortable with." },
  { scenario: 'Cooking companion', help: 'Send a photo of ingredients and ask "What can I cook with these?" or request recipes in your regional language.' },
  { scenario: 'Small shop owner', help: 'Ask for a festival sale poster or a menu card with your shop name - ready to share on WhatsApp in seconds.' },
  { scenario: 'Family occasions', help: 'Make a birthday, wedding or Bihu greeting card with the person\'s name written on it, in your language.' },
  { scenario: 'Rural & semi-urban users', help: 'Ask farming questions, scheme queries, or health questions in your native language without needing English.' },
];

const faqs = [
  { q: 'Is Jantra Bot free to use?', a: 'Yes, Jantra Bot is currently free during the beta period. Standard WhatsApp data charges from your network provider may apply.' },
  { q: 'Do I need to create an account?', a: 'No. There are no accounts, logins, or passwords. Your WhatsApp number is your identity.' },
  { q: 'Does the bot store my conversations?', a: 'Jantra Bot stores recent conversation in Assistant mode so follow-up questions work. You can clear it any time: tap 🏠 Main Menu → 🗑️ Clear Chat History. Images, documents, and voice recordings are not stored after processing; the file cache clears after 60 minutes.' },
  { q: 'Is there a Jantra Bot app?', a: 'You do not need an app - WhatsApp is enough. But a native Android app is available on Google Play if you prefer a dedicated space, and an iPhone app is currently in review on the App Store. Everything the bot does on WhatsApp works the same in the app.' },
  { q: 'Can I use Jantra Bot on WhatsApp Web?', a: 'Yes - Jantra Bot works wherever WhatsApp works: mobile WhatsApp, WhatsApp Web, WhatsApp Desktop, and the Jantra Bot companion app on Android.' },
  { q: "What if the bot doesn't understand my voice note?", a: 'Try recording in a quieter environment or speak more clearly. If the problem persists, type your question instead.' },
  { q: 'Can I hear answers read out loud?', a: 'Yes. Every reply has a 🔊 Listen button - tap it to play the answer as audio. Assamese uses ElevenLabs for a natural voice; other languages use Sarvam AI text-to-speech.' },
  { q: 'What kinds of files can I send?', a: 'Photos (JPEG, PNG, WEBP), documents (PDF, DOCX, DOC, PPTX, TXT), and WhatsApp chat exports (ZIP). The bot opens a quick picker for each file so you choose the action - Summarize, Find in file, Read text, Describe, or Ask about this.' },
  { q: 'Can I use multiple languages in one session?', a: "Yes. By default (🌐 Auto) the bot replies in whatever language each message is in. If you set a fixed language, you can still ask in any language and the reply comes in your set language. Change it any time: tap 🌐 Set Reply Language under any reply." },
  { q: 'Can Jantra Bot make pictures?', a: 'Yes. Ask for a card, poster, logo or any picture and it is made straight away; send a photo and ask for changes to edit it. Up to 10 pictures a day. It will not make fake payment or earnings screenshots, fake receipts or documents, or harmful or explicit images.' },
  { q: 'Do I need to type commands?', a: 'No. Everything works with taps - tap 🏠 Main Menu under any reply to change language or mode, play games, see your settings or clear your chat.' },
  { q: 'Can I type my language in English letters?', a: 'Yes. You can write in the native script or in English letters (romanised) - for example "ajir botor kenekua". Jantra Bot understands both and always replies in your chosen language.' },
  { q: 'Is there a message limit?', a: 'There is no strict daily limit for regular usage. Extremely high-volume usage may be rate-limited automatically.' },
  { q: 'What AI powers Jantra Bot?', a: 'Sarvam AI (built for Indian languages) handles most chat replies and voice transcription. Google Gemini powers live information with web search, translations, creating and editing pictures, image and document understanding, and games. ElevenLabs provides the natural Assamese voice for spoken replies.' },
  { q: 'Can businesses use Jantra Bot?', a: 'Jantra Bot is built for individuals. For business or institutional deployments, contact Coding Ryder directly.' },
  { q: 'How do I give feedback?', a: 'Email connect@codingryder.com - Rakesh personally reads every message. You can also use the feedback form at codingryder.com.' },
];

const specs = [
  { k: 'Platform', v: 'WhatsApp Business API (via Twilio & Meta Cloud API) · Native Android app (iOS in App Store review)' },
  { k: 'AI / Language Models', v: 'Sarvam AI sarvam-105b (most chat replies) · Google Gemini 2.5 Flash (live info with web search, translations, images, documents, games)' },
  { k: 'Voice Transcription', v: 'Sarvam AI - saarika:v2.5 + saaras:v3 (Assamese)' },
  { k: 'Text-to-Speech (🔊 Listen)', v: 'ElevenLabs (Assamese - eleven_v4_turbo) · Sarvam AI Bulbul (other languages)' },
  { k: 'Factual / Date / News Queries', v: 'Routed to Google Search for up-to-date, dated answers' },
  { k: 'Backend Framework', v: 'Python · FastAPI · Uvicorn (async)' },
  { k: 'Database', v: 'PostgreSQL on Supabase (cloud-hosted)' },
  { k: 'Hosting', v: 'Render (cloud deployment, always-on)' },
  { k: 'Language Detection', v: 'langdetect library + Sarvam language-code enforcement' },
  { k: 'Supported Formats', v: 'Text · Voice notes · Images (JPEG, PNG, WEBP) · PDF, DOCX, DOC, PPTX, TXT · WhatsApp chat exports (ZIP)' },
  { k: 'Picture Creation', v: 'Create & edit pictures, cards, posters and logos · 10 per user per day · fake payment proofs and harmful images refused' },
  { k: 'File Picker', v: '3-button action picker per file; 60-minute follow-up window (restarts on each question); files not persisted' },
  { k: 'Reply Formatting', v: 'Model Markdown converted to WhatsApp formatting (bold, lists, code blocks); long code sent in parts' },
  { k: 'Context Window', v: 'Last 60 minutes of conversation per user (Assistant mode)' },
  { k: 'Modes', v: 'Assistant (incl. translations & word meanings) · Play' },
  { k: 'Languages Supported', v: '10 total + 🌐 Auto (replies in the language you write) · Voice input in 8 (Assamese, Kannada, Hindi, Bengali, Tamil, Odia, Malayalam, English) · Text-only: Punjabi, Nepali' },
  { k: 'Mobile Apps', v: 'Android: live on Google Play (com.codingryder.jantrabot) · iOS: in App Store review' },
  { k: 'Current Status', v: 'Beta - actively developed by Coding Ryder' },
];

export default function JantraBotGuidePage() {
  return (
    <>
      {/* Hero */}
      <section className="border-b border-slate-200 bg-gradient-to-b from-emerald-50/60 via-emerald-50/20 to-white">
        <div className="container-page py-16 sm:py-20">
          <div className="mx-auto max-w-3xl text-center">
            <span className="badge">
              <BookOpen className="h-3.5 w-3.5" aria-hidden />
              Complete user guide
            </span>
            <h1 className="heading-display mt-5">Jantra Bot - User Guide</h1>
            <p className="prose-lead mt-5">
              Your multilingual AI assistant on WhatsApp. Answers anything · 10 languages + Auto ·
              Voice, pictures & files · No downloads.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <a href="https://bot.jantrikai.com" className="btn-primary">
                Try Jantra Bot
                <ArrowRight className="h-4 w-4" aria-hidden />
              </a>
              <Link href="/bot/" className="btn-secondary">
                <ArrowLeft className="h-4 w-4" aria-hidden />
                Back to Jantra Bot
              </Link>
            </div>
            <dl className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
              {heroStats.map((s) => (
                <div
                  key={s.label}
                  className="rounded-xl border border-emerald-100 bg-white/70 px-4 py-3 text-center shadow-sm backdrop-blur"
                >
                  <dt className="text-xs font-medium uppercase tracking-wider text-slate-500">{s.label}</dt>
                  <dd className="mt-1 text-lg font-bold text-emerald-700">{s.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* Two-column body */}
      <div className="container-page py-12 sm:py-16">
        <div className="lg:grid lg:grid-cols-[240px_minmax(0,1fr)] lg:gap-12 xl:grid-cols-[260px_minmax(0,1fr)] xl:gap-16">
          <GuideTOC items={toc} accent={ACCENT} />

          <article className="mt-10 min-w-0 space-y-20 lg:mt-0">
            {/* Section 1 — Introduction */}
            <section id="introduction" className="scroll-mt-24">
              <SectionHeading n={1} title="Introduction" icon={MessageSquareText} />
              <p className="prose-lead mt-6">
                Jantra Bot is a multilingual AI assistant that lives entirely inside WhatsApp - the
                messaging app you already use every day. There are no downloads, no signups, no new
                apps to learn. Just open a chat with the bot and start asking questions in any of 10
                supported languages.
              </p>
              <p className="mt-5 text-base leading-7 text-slate-700">
                Built by Coding Ryder and powered by Sarvam AI and Google Gemini, Jantra Bot
                combines cutting-edge AI with deep support for Indian languages - including
                Assamese, Kannada, Hindi, Bengali, Tamil, Odia, Malayalam, Punjabi and Nepali,
                typed in the native script or in English letters.
              </p>

              <h3 className="mt-10 text-xl font-bold text-slate-900">Who is it for?</h3>
              <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {audiences.map((a) => (
                  <div
                    key={a.label}
                    className="rounded-xl border border-slate-200 bg-white p-5 transition hover:border-emerald-300 hover:shadow-sm"
                  >
                    <h4 className="text-sm font-semibold text-emerald-700">{a.label}</h4>
                    <p className="mt-1.5 text-sm leading-6 text-slate-700">{a.body}</p>
                  </div>
                ))}
              </div>

              <Callout kind="mission" title="Our mission">
                To make world-class AI accessible in every Indian language, for every person,
                without any barrier - through a platform they already trust: WhatsApp.
              </Callout>
            </section>

            {/* Section 2 — Key Features */}
            <section id="key-features" className="scroll-mt-24">
              <SectionHeading n={2} title="Key Features" icon={Layers} />
              <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {features.map((f) => (
                  <div
                    key={f.title}
                    className="group rounded-2xl border border-slate-200 bg-white p-5 transition hover:border-emerald-300 hover:shadow-md"
                  >
                    <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700 transition group-hover:bg-emerald-100">
                      <f.icon className="h-5 w-5" aria-hidden />
                    </div>
                    <h3 className="mt-4 text-base font-semibold text-slate-900">{f.title}</h3>
                    <p className="mt-2 text-sm leading-6 text-slate-600">{f.body}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* Section 3 — Getting Started */}
            <section id="getting-started" className="scroll-mt-24">
              <SectionHeading n={3} title="Getting Started" icon={CheckCircle2} />
              <p className="mt-6 text-base text-slate-700">
                You can be up and running in under 30 seconds.
              </p>
              <ol className="mt-6 space-y-3">
                {gettingStarted.map((s, idx) => (
                  <li
                    key={s.step}
                    className="flex items-start gap-4 rounded-xl border border-slate-200 bg-white p-5"
                  >
                    <span className="inline-flex h-9 w-9 flex-none items-center justify-center rounded-full bg-emerald-600 text-sm font-bold text-white">
                      {idx + 1}
                    </span>
                    <div>
                      <p className="text-xs font-medium uppercase tracking-wider text-emerald-700">{s.step}</p>
                      <h3 className="mt-0.5 text-base font-semibold text-slate-900">{s.title}</h3>
                      <p className="mt-1 text-sm leading-6 text-slate-700">{s.body}</p>
                    </div>
                  </li>
                ))}
              </ol>
              <a
                href="https://bot.jantrikai.com"
                className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-500 px-6 py-4 text-base font-semibold text-white shadow-sm transition hover:bg-emerald-600"
              >
                Try it now: bot.jantrikai.com
                <ArrowRight className="h-4 w-4" aria-hidden />
              </a>

              {/* Optional: companion app */}
              <aside className="mt-6 rounded-2xl border border-emerald-200 bg-gradient-to-br from-emerald-50 to-white p-5">
                <div className="flex items-start gap-4">
                  <span className="inline-flex h-10 w-10 flex-none items-center justify-center rounded-xl bg-emerald-100 text-emerald-700 ring-1 ring-inset ring-emerald-200">
                    <Smartphone className="h-5 w-5" aria-hidden />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold uppercase tracking-wider text-emerald-800">
                      Optional - Jantra Bot companion app
                    </p>
                    <p className="mt-1.5 text-sm leading-6 text-slate-700">
                      You don&apos;t need any app to use Jantra Bot - WhatsApp is enough. But if
                      you&apos;d like a dedicated space with faster access, a native Android app is
                      live on Google Play. An iPhone app is currently in review on the App Store.
                    </p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      <a
                        href="https://play.google.com/store/apps/details?id=com.codingryder.jantrabot"
                        className="inline-flex items-center gap-2 rounded-lg bg-slate-900 px-3 py-2 text-xs font-semibold text-white hover:bg-slate-800"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Get the Android app
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden />
                      </a>
                      <span className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-500">
                        iPhone app - coming soon
                      </span>
                    </div>
                  </div>
                </div>
              </aside>
            </section>

            {/* Section 4 — Modes */}
            <section id="modes" className="scroll-mt-24">
              <SectionHeading n={4} title="User Guide - Modes" icon={Terminal} />
              <p className="mt-6 text-base text-slate-700">
                Jantra Bot has two modes. Assistant handles everything you type - questions,
                translations and word meanings - and Play is for games. Switch any time: tap 🏠 Main Menu → ⚙️ Change Mode.
              </p>

              <div className="mt-8 space-y-5">
                {modes.map((m) => (
                  <div key={m.title} className="rounded-2xl border border-slate-200 bg-white p-6">
                    <h3 className="text-base font-bold text-emerald-700 sm:text-lg">{m.title}</h3>
                    <p className="mt-3 text-sm leading-6 text-slate-700">{m.body}</p>
                    <p className="mt-4 text-xs font-semibold uppercase tracking-wider text-slate-500">
                      {m.examplesLabel}
                    </p>
                    <ul className="mt-2 space-y-1.5 text-sm text-slate-700">
                      {m.examples.map((e) => (
                        <li key={e} className="flex items-start gap-2">
                          <span className="mt-2 inline-block h-1 w-1 flex-none rounded-full bg-emerald-500" />
                          <span>{e}</span>
                        </li>
                      ))}
                    </ul>
                    {m.tip && (
                      <p className="mt-4 rounded-lg bg-emerald-50 px-3 py-2 text-xs italic text-emerald-900 ring-1 ring-inset ring-emerald-100">
                        {m.tip}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </section>

            {/* Section 5 — Languages */}
            <section id="languages" className="scroll-mt-24">
              <SectionHeading n={5} title="Supported Languages" icon={Languages} />
              <p className="mt-6 text-base text-slate-700">
                Jantra Bot supports 10 languages. For each language, you can send messages in the
                native script or in romanised (English letters) form - the bot understands both.
              </p>
              <div className="mt-6 overflow-x-auto rounded-2xl border border-slate-200">
                <table className="min-w-full divide-y divide-slate-200 text-sm">
                  <thead className="bg-emerald-50">
                    <tr>
                      <th className="px-4 py-3 text-left font-semibold text-emerald-900">#</th>
                      <th className="px-4 py-3 text-left font-semibold text-emerald-900">Language</th>
                      <th className="px-4 py-3 text-left font-semibold text-emerald-900">Script</th>
                      <th className="px-4 py-3 text-left font-semibold text-emerald-900">Code</th>
                      <th className="px-4 py-3 text-left font-semibold text-emerald-900">Voice</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 bg-white">
                    {languages.map((l) => (
                      <tr key={l.code} className="hover:bg-emerald-50/40">
                        <td className="px-4 py-3 text-slate-500">{l.n}</td>
                        <td className="px-4 py-3 font-medium text-slate-900">{l.name}</td>
                        <td className="px-4 py-3 text-slate-700">{l.script}</td>
                        <td className="px-4 py-3">
                          <code className="rounded bg-slate-100 px-1.5 py-0.5 text-xs">{l.code}</code>
                        </td>
                        <td className="px-4 py-3">
                          {l.voice ? (
                            <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
                              <CheckCircle2 className="h-3.5 w-3.5" aria-hidden />
                            </span>
                          ) : (
                            <span className="text-slate-400">—</span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="mt-4 text-sm text-slate-600">
                New users start in <strong>🌐 Auto (Your Language)</strong>: Jantra Bot replies
                in whatever language you write - even if you type it in English letters, the reply comes
                in that language&apos;s own script, so 🔊 Listen sounds natural.
              </p>
              <p className="mt-3 text-sm text-slate-600">
                To pick a fixed language, tap 🌐 Set Reply Language under any reply - a menu appears with all
                options.
              </p>
            </section>

            {/* Section 6 — Voice & Listen */}
            <section id="voice" className="scroll-mt-24">
              <SectionHeading n={6} title="Voice & Listen" icon={Mic} />
              <p className="mt-6 text-base text-slate-700">
                Jantra Bot works both ways with voice. Send a voice note instead of typing - just
                hold the microphone button in WhatsApp and speak naturally. And tap the{' '}
                <span className="whitespace-nowrap">🔊 Listen</span> button under any reply to hear
                it read back to you in your language.
              </p>

              <h3 className="mt-8 text-lg font-bold text-slate-900">Voice notes - how it works</h3>
              <ol className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {voiceSteps.map((s) => (
                  <li
                    key={s.n}
                    className="flex items-start gap-4 rounded-xl border border-slate-200 bg-white p-4"
                  >
                    <span className="inline-flex h-7 w-7 flex-none items-center justify-center rounded-full bg-emerald-600 text-xs font-semibold text-white">
                      {s.n}
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-slate-900">{s.title}</p>
                      <p className="mt-1 text-sm text-slate-700">{s.body}</p>
                    </div>
                  </li>
                ))}
              </ol>

              <h3 className="mt-10 text-lg font-bold text-slate-900">Voice tech - Sarvam AI & ElevenLabs</h3>
              <p className="mt-3 text-sm leading-6 text-slate-700">
                Jantra Bot uses <strong>Sarvam AI</strong> (sarvam.ai) for voice transcription - an
                Indian startup whose models are trained natively on Indian languages, so it's far
                more accurate on Indian accents than generic engines. For spoken replies (Listen)
                it uses Sarvam&apos;s text-to-speech in most languages, and{' '}
                <strong>ElevenLabs</strong> for Assamese to deliver a notably more natural voice.
              </p>
              <p className="mt-3 text-sm leading-6 text-slate-700">
                Voice input works across 8 languages today (Assamese, Kannada, Hindi, Bengali,
                Tamil, Odia, Malayalam, English). Punjabi and Nepali are text-only for now.
              </p>

              <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {voiceTips.map((v) => (
                  <div key={v.label} className="rounded-xl border border-slate-200 bg-white p-4">
                    <p className="text-sm font-semibold text-emerald-700">{v.label}</p>
                    <p className="mt-1 text-sm text-slate-700">{v.body}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* Section 7 — Images, Documents & Chats */}
            <section id="images" className="scroll-mt-24">
              <SectionHeading n={7} title="Pictures, Documents & Chats" icon={ImageIcon} />
              <p className="mt-6 text-base text-slate-700">
                Jantra Bot makes pictures for you, and reads anything you can send in WhatsApp -
                photos, PDFs, Word and PowerPoint files, text files, even full WhatsApp chat exports.
                For every file it opens a small 3-button picker so you tell it exactly what you want
                done.
              </p>

              <h3 className="mt-8 text-lg font-bold text-slate-900">Create & edit pictures</h3>
              <p className="mt-3 text-sm leading-6 text-slate-700">
                Just ask in plain words, in any language. Jantra Bot picks a beautiful design itself
                and sends the picture straight away - then you can ask for any change.
              </p>
              <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {createExamples.map((row) => (
                  <div key={row.type} className="rounded-xl border border-slate-200 bg-white p-4">
                    <p className="text-sm font-semibold text-emerald-700">{row.type}</p>
                    <p className="mt-1 text-sm text-slate-700">{row.examples}</p>
                  </div>
                ))}
              </div>
              <p className="mt-4 text-sm leading-6 text-slate-600">
                Up to 10 pictures a day per person. For everyone&apos;s safety, Jantra Bot won&apos;t
                make fake payment, transfer or earnings screenshots and receipts, fake documents, or
                harmful or explicit images.
              </p>

              <h3 className="mt-10 text-lg font-bold text-slate-900">Reading photos - how it works</h3>
              <ol className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {imageSteps.map((s) => (
                  <li
                    key={s.n}
                    className="flex items-start gap-4 rounded-xl border border-slate-200 bg-white p-4"
                  >
                    <span className="inline-flex h-7 w-7 flex-none items-center justify-center rounded-full bg-emerald-600 text-xs font-semibold text-white">
                      {s.n}
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-slate-900">{s.title}</p>
                      <p className="mt-1 text-sm text-slate-700">{s.body}</p>
                    </div>
                  </li>
                ))}
              </ol>

              <h3 className="mt-10 text-lg font-bold text-slate-900">What kinds of images work best</h3>
              <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {imageTypes.map((row) => (
                  <div key={row.type} className="rounded-xl border border-slate-200 bg-white p-4">
                    <p className="text-sm font-semibold text-emerald-700">{row.type}</p>
                    <p className="mt-1 text-sm text-slate-700">{row.examples}</p>
                  </div>
                ))}
              </div>

              <h3 className="mt-10 text-lg font-bold text-slate-900">Documents & chat exports</h3>
              <p className="mt-3 text-sm leading-6 text-slate-700">
                Send a file and the bot opens an action picker. After that you can keep asking
                questions about the file for 60 minutes - each question restarts the timer. After
                that the file is forgotten, and the bot tells you to re-send it if you need it again.
              </p>
              <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {fileFlows.map((f) => (
                  <div key={f.kind} className="rounded-2xl border border-slate-200 bg-white p-5">
                    <div className="flex items-center gap-3">
                      <span className="inline-flex h-10 w-10 flex-none items-center justify-center rounded-xl bg-emerald-50 text-emerald-700 ring-1 ring-inset ring-emerald-100">
                        <f.icon className="h-5 w-5" aria-hidden />
                      </span>
                      <p className="text-sm font-semibold text-slate-900">{f.kind}</p>
                    </div>
                    <p className="mt-3 text-xs font-semibold uppercase tracking-wider text-emerald-700">
                      Picker options
                    </p>
                    <p className="mt-1 text-sm text-slate-700">{f.actions}</p>
                    <p className="mt-3 text-sm leading-6 text-slate-700">{f.body}</p>
                  </div>
                ))}
              </div>

              <Callout kind="note" title="Privacy">
                Images and files are sent to Google Gemini for analysis and are not stored by
                Jantra Bot after processing. Only the text answer stays in your conversation
                history, and the file cache clears after 60 minutes.
              </Callout>
            </section>

            {/* Section 8 — Menus & Buttons */}
            <section id="buttons" className="scroll-mt-24">
              <SectionHeading n={8} title="Menus & Buttons" icon={Terminal} />
              <p className="mt-6 text-base text-slate-700">
                You never need to type a command. Everything in Jantra Bot is a tap away - tap{' '}
                <span className="whitespace-nowrap">🏠 Main Menu</span> under any reply to see all
                options. They work in all modes and languages.
              </p>
              <div className="mt-6 overflow-x-auto rounded-2xl border border-slate-200">
                <table className="min-w-full divide-y divide-slate-200 text-sm">
                  <thead className="bg-emerald-50">
                    <tr>
                      <th className="px-4 py-3 text-left font-semibold text-emerald-900">Button</th>
                      <th className="px-4 py-3 text-left font-semibold text-emerald-900">What it does</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 bg-white">
                    {buttons.map((b) => (
                      <tr key={b.btn} className="hover:bg-emerald-50/40">
                        <td className="whitespace-nowrap px-4 py-3 align-top font-medium text-slate-900">{b.btn}</td>
                        <td className="px-4 py-3 text-slate-700">{b.does}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            {/* Section 9 — Tips */}
            <section id="tips" className="scroll-mt-24">
              <SectionHeading n={9} title="Tips & Tricks" icon={Lightbulb} />
              <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {tips.map((t) => (
                  <div
                    key={t.title}
                    className="rounded-xl border border-slate-200 bg-white p-5"
                  >
                    <h3 className="flex items-start gap-2 text-base font-semibold text-emerald-700">
                      <Lightbulb className="mt-0.5 h-4 w-4 flex-none" aria-hidden />
                      {t.title}
                    </h3>
                    <p className="mt-2 text-sm leading-6 text-slate-700">{t.body}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* Section 10 — Use Cases */}
            <section id="use-cases" className="scroll-mt-24">
              <SectionHeading n={10} title="Use Cases" icon={CheckCircle2} />
              <div className="mt-6 overflow-x-auto rounded-2xl border border-slate-200">
                <table className="min-w-full divide-y divide-slate-200 text-sm">
                  <thead className="bg-emerald-50">
                    <tr>
                      <th className="px-4 py-3 text-left font-semibold text-emerald-900">Scenario</th>
                      <th className="px-4 py-3 text-left font-semibold text-emerald-900">How Jantra Bot helps</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 bg-white">
                    {useCases.map((u) => (
                      <tr key={u.scenario} className="hover:bg-emerald-50/40">
                        <td className="px-4 py-3 align-top font-medium text-slate-900">{u.scenario}</td>
                        <td className="px-4 py-3 text-slate-700">{u.help}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            {/* Section 11 — FAQs */}
            <section id="faqs" className="scroll-mt-24">
              <SectionHeading n={11} title="Frequently Asked Questions" icon={HelpCircle} />
              <p className="mt-4 text-sm text-slate-600">Tap any question to expand the answer.</p>
              <div className="mt-6 space-y-3">
                {faqs.map((f) => (
                  <FAQItem key={f.q} q={f.q} a={f.a} accent={ACCENT} />
                ))}
              </div>
            </section>

            {/* Section 12 — Specs */}
            <section id="specs" className="scroll-mt-24">
              <SectionHeading n={12} title="Technical Specifications" icon={Cpu} />
              <div className="mt-6 overflow-hidden rounded-2xl border border-slate-200">
                <table className="min-w-full divide-y divide-slate-200 text-sm">
                  <tbody className="divide-y divide-slate-200 bg-white">
                    {specs.map((s) => (
                      <tr key={s.k} className="hover:bg-emerald-50/40">
                        <td className="w-2/5 px-4 py-3 align-top font-semibold text-emerald-700">{s.k}</td>
                        <td className="px-4 py-3 text-slate-700">{s.v}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            {/* Section 13 — Developer */}
            <section id="developer" className="scroll-mt-24">
              <SectionHeading n={13} title="About the Developer" icon={User} />
              <div className="mt-6 rounded-2xl border border-slate-200 bg-gradient-to-br from-emerald-50/70 to-white p-6">
                <div className="flex items-start gap-4">
                  <div className="inline-flex h-14 w-14 flex-none items-center justify-center rounded-full bg-emerald-600 text-base font-bold text-white shadow-sm">
                    RG
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-slate-900">Rakesh Gogoi</h3>
                    <p className="text-sm text-slate-600">Founder · Developer · Designer</p>
                    <p className="mt-1 text-sm font-medium text-emerald-700">Coding Ryder</p>
                  </div>
                </div>
                <p className="mt-5 text-sm leading-6 text-slate-700">
                  Rakesh Gogoi is the solo developer behind Jantra Bot and the Coding Ryder brand.
                  With a passion for making technology accessible to everyone - regardless of
                  language, literacy, or location - Rakesh built Jantra Bot to bridge the gap
                  between powerful AI tools and everyday users across India.
                </p>
                <p className="mt-3 text-sm leading-6 text-slate-700">
                  Jantra Bot is a personal passion project, built and maintained entirely by Rakesh
                  during his own time. Every feature, language addition, and improvement comes from
                  direct conversations with real users and a genuine desire to make AI useful for
                  people in their own language.
                </p>
              </div>

              <h3 className="mt-8 text-lg font-bold text-slate-900">About Coding Ryder</h3>
              <p className="mt-3 text-sm leading-6 text-slate-700">
                Coding Ryder is an indie tech brand focused on building practical, language-inclusive
                digital products for everyday users. The brand's philosophy: "Technology should
                speak your language - not the other way around."
              </p>
              <ul className="mt-4 grid grid-cols-1 gap-2 text-sm text-slate-700">
                {[
                  'Independent, bootstrapped - no VC funding, no corporate agenda.',
                  'Focused on Indian-language users and underserved digital communities.',
                  'Open to collaboration, feedback, and community-driven development.',
                  'All products are built with privacy and simplicity as first principles.',
                ].map((it) => (
                  <li key={it} className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 flex-none text-emerald-600" aria-hidden />
                    <span>{it}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-6 text-xs text-slate-500">
                Powered by Google Gemini · Sarvam AI · ElevenLabs · FastAPI · PostgreSQL · WhatsApp
                Business API
              </p>
            </section>

            {/* Section 14 — Contact */}
            <section id="contact" className="scroll-mt-24">
              <SectionHeading n={14} title="Contact & Feedback" icon={PhoneCall} />
              <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <ContactCard
                  label="Try Jantra Bot"
                  value="bot.jantrikai.com"
                  sub="Opens a WhatsApp chat with the bot directly"
                  href="https://bot.jantrikai.com"
                />
                <ContactCard
                  label="Feedback / Support"
                  value="connect@codingryder.com"
                  sub="Email us with feedback, bugs, or ideas"
                  href="mailto:connect@codingryder.com"
                />
                <ContactCard
                  label="Website"
                  value="codingryder.com"
                  sub="Product page, user guide, and updates"
                  href="https://codingryder.com"
                />
                <ContactCard
                  label="Jantrik AI"
                  value="jantrikai.com"
                  sub="The platform homepage for all Jantra products"
                  href="/"
                  internal
                />
              </div>

              <div className="mt-8 overflow-hidden rounded-2xl bg-gradient-to-br from-emerald-500 to-emerald-700 p-8 text-center text-white shadow-md">
                <p className="text-xl font-bold">Ready to try it?</p>
                <a
                  href="https://bot.jantrikai.com"
                  className="mt-3 inline-flex items-center gap-2 text-lg font-semibold underline decoration-2 underline-offset-4 hover:text-emerald-50"
                >
                  bot.jantrikai.com
                  <ArrowRight className="h-5 w-5" aria-hidden />
                </a>
              </div>

              <p className="mt-8 text-center text-xs text-slate-500">
                © 2026 Coding Ryder · All rights reserved · Currently in Beta
                <br />
                Jantra Bot is a product of Coding Ryder · Powered by Google Gemini · Sarvam AI ·
                ElevenLabs
              </p>
            </section>
          </article>
        </div>
      </div>
    </>
  );
}

function SectionHeading({
  n,
  title,
  icon: Icon,
}: {
  n: number;
  title: string;
  icon: LucideIcon;
}) {
  return (
    <div className="flex items-center gap-4 border-b border-slate-200 pb-4">
      <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700 ring-1 ring-inset ring-emerald-100">
        <Icon className="h-5 w-5" aria-hidden />
      </span>
      <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
        <span className="text-emerald-600">{n}.</span> {title}
      </h2>
    </div>
  );
}

function Callout({
  kind,
  title,
  children,
}: {
  kind: 'note' | 'mission' | 'tip';
  title: string;
  children: React.ReactNode;
}) {
  const styles =
    kind === 'mission'
      ? 'border-emerald-200 bg-gradient-to-br from-emerald-50 to-white'
      : kind === 'tip'
      ? 'border-emerald-200 bg-emerald-50/60'
      : 'border-amber-200 bg-amber-50/60';
  const titleColor =
    kind === 'mission' ? 'text-emerald-800' : kind === 'tip' ? 'text-emerald-800' : 'text-amber-800';
  return (
    <aside className={`mt-8 rounded-2xl border ${styles} p-5`}>
      <p className={`text-xs font-semibold uppercase tracking-wider ${titleColor}`}>{title}</p>
      <div className="mt-2 text-sm leading-6 text-slate-700">{children}</div>
    </aside>
  );
}

function ContactCard({
  label,
  value,
  sub,
  href,
  internal,
}: {
  label: string;
  value: string;
  sub: string;
  href: string;
  internal?: boolean;
}) {
  const className =
    'block rounded-xl border border-slate-200 bg-white p-5 transition hover:border-emerald-300 hover:bg-emerald-50/50 hover:shadow-sm';
  const content = (
    <>
      <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">{label}</p>
      <p className="mt-2 text-base font-semibold text-emerald-700">{value}</p>
      <p className="mt-1 text-sm text-slate-700">{sub}</p>
    </>
  );
  if (internal) {
    return (
      <Link href={href} className={className}>
        {content}
      </Link>
    );
  }
  return (
    <a href={href} className={className} target="_blank" rel="noopener noreferrer">
      {content}
    </a>
  );
}
