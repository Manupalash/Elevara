# Elevara 🚀
### *Elevate Your Interviews*

Elevara is an AI-powered interview preparation platform designed to help candidates bridge the gap between their current profile and their dream job. By leveraging the Gemini API, Elevara analyzes job descriptions and resumes to generate tailored interview plans, predict technical/behavioral questions, and optimize resumes for ATS compatibility.

![Elevara Hero](https://via.placeholder.com/1200x600/131212/FFAD99?text=Elevara+-+Elevate+Your+Interviews)

## ✨ Features

- **🎯 AI Interview Plan Generation**: Instant analysis of job requirements vs. your profile.
- **🔑 Bring Your Own Key (BYOK)**: Connect your own Gemini API key for uninterrupted, high-quota service.
- **📄 Automated Resume Tailoring**: Generate ATS-optimized resumes based on specific job descriptions.
- **🛡️ Secure Encryption**: User API keys are encrypted at rest using AES-256-CBC.
- **⚡ Production Ready**: Built-in rate limiting, secure session management, and robust error handling.

## 🛠️ Tech Stack

**Frontend:**
- React (Vite)
- SCSS / Vanilla CSS
- Lucide React (Iconography)
- Axios (API Communication)

**Backend:**
- Node.js & Express
- MongoDB (Mongoose)
- Google Gemini API
- JWT & Cookies (Authentication)
- Crypto (Security)
- Puppeteer (PDF Generation)

## 🚀 Getting Started

### Prerequisites
- Node.js (v18+)
- MongoDB (Local or Atlas)
- Gemini API Key (from [Google AI Studio](https://aistudio.google.com/))

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/Manupalash/Elevara.git
   cd Elevara
   ```

2. **Backend Setup:**
   ```bash
   cd Backend
   npm install
   ```
   Create a `.env` file in the `Backend` directory:
   ```env
   PORT=3000
   MONGO_URI=your_mongodb_uri
   JWT_SECRET=your_jwt_secret
   ENCRYPTION_SECRET=your_32_char_encryption_secret
   GOOGLE_GENAI_API_KEY=your_fallback_gemini_key
   FRONTEND_URL=http://localhost:5173
   NODE_ENV=development
   ```
   Run the backend:
   ```bash
   npm run dev
   ```

3. **Frontend Setup:**
   ```bash
   cd ../Frontend
   npm install
   ```
   Run the frontend:
   ```bash
   npm run dev
   ```

## 📸 Screenshots

| Landing Page | Dashboard |
| :---: | :---: |
| ![Landing](https://via.placeholder.com/400x250/131212/FFAD99?text=Landing+Page) | ![Dashboard](https://via.placeholder.com/400x250/131212/FFAD99?text=Dashboard) |

## 🛡️ Security

- **BYOK Model**: Users can provide their own API keys, reducing server-side costs and quota issues.
- **Encrypted Keys**: All user-provided keys are encrypted before storage.
- **Rate Limiting**: Protection against brute-force and spam requests.
- **HTTP-Only Cookies**: Secure session management to prevent XSS.

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

Built with ❤️ by [Manu Palash](https://github.com/Manupalash)
