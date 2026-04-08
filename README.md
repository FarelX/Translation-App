# PollyGlot Translation App

A secure and lightweight web application that provides smart text translation using LLM APIs (compatible with OpenAI SDK / Llama 3.1) and features a built-in Text-to-Speech engine. Built with Vanilla JavaScript on the frontend and an Express.js backend.

## 📸 Preview

![preview](public\images\ss.gif)

## ✨ Features

- **Smart Translation** - Powered by advanced AI models (such as Llama 3.1) to get accurate translations.
- **Text-to-Speech (TTS)** - Listen to the translated text natively using the Web Speech API—no extra API costs!
- **Multiple Languages** - Translate English to French, Spanish, Japanese, and more.
- **Top-Notch Security** - Built-in robust protections including `express-rate-limit` to prevent API spam (Denial of Wallet) and `DOMPurify` to defend against XSS attacks.
- **Clean Interface** - Responsive and modern UI with interactive chat-style elements.

## 📋 Prerequisites

Before you begin, ensure you have the following installed:

- Node.js (v18 or higher recommended)
- npm or yarn
- An API Key and Base URL from an OpenAI-compatible API provider (e.g., Groq, Cloudflare, etc., hosting Llama models).

## 🔧 Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/FarelX/translation-app.git
   cd translation-app
   ```

````

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Set up environment variables**

   Create a `.env` file in the project root:

   ```bash
   touch .env
   ```

   Add your API configurations:

   ```env
   AI_KEY=your_api_key_here
   AI_URL=your_api_base_url_here
   AI_MODEL=llama-3.1-8b-instant
   PORT=3001
   ```

   > ⚠️ **Important:** Never commit your `.env` file to version control.

4. **Run the local server**

   ```bash
   npm start
   ```

   The app should now be running at `http://localhost:3001`

## 📁 Project Structure

```
translation-app/
├── api/
│   └── server.js     # Express.js backend & API routing
├── public/
│   ├── images/       # Static image assets (flags, icons)
│   ├── index.html    # Main HTML structure
│   ├── script.js     # Frontend logic (Fetch API, TTS, DOMPurify)
│   └── styles.css    # UI styling
├── .env              # Environment variables (not tracked)
├── package.json      # Project dependencies
└── README.md         # This file
```

## 🔐 Security Notes

- **XSS Protection**: All user inputs and AI outputs are strictly sanitized on the client side using `DOMPurify` before rendering to the DOM.
- **Rate Limiting**: The `/api/translate` endpoint is protected by `express-rate-limit` (Max 50 requests per 15 minutes) to prevent abuse.
- **Input Validation**: Backend restricts prompt length (max 500 characters) to avoid excessive token consumption.
- **API Secret Management**: The API key is securely managed in the backend via `.env` and never exposed to the browser.

## 🛠️ Technologies Used

- **Frontend:** HTML5, CSS3, Vanilla JavaScript (ES6+), DOMPurify (CDN)
- **Backend:** Node.js, Express.js
- **API Connectivity:** OpenAI Node SDK
- **Web APIs:** Web Speech API (SpeechSynthesis)

## 📝 Usage

1. Select your target language by clicking one of the flag icons.
2. Type the text you want to translate in the input field.
3. Click the send button to fetch the translation.
4. Click the 🔊 speaker icon on the AI's response to hear the pronunciation.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📚 Course Information

This project was built and expanded upon as part of the **AI Engineering** section of the [Scrimba Full Stack Developer Path](https://scrimba.com/fullstack-path-c0fullstack).

```

```
````
