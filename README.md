# KisanVaani – Voice-First Krishi & Mandi Assistant

**Theme:** Livelihoods and Small Business  
**Built for:** Scaler x Flow – Build for Bharat (Round 2)

## Overview
**KisanVaani** is a voice-first mobile web assistant built for small and marginal farmers across rural India. Instead of navigating complex English menus or typing in regional scripts, farmers simply tap one large button and speak naturally in Hindi, Hinglish, or Marathi to check real-time Mandi crop prices, hyperlocal weather alerts, crop disease remedies, and PM-KISAN scheme details.

## Key Features
- **Hands-Free Voice Flow:** Real-time Speech-to-Text (Web Speech API) + conversational Indian Hindi Text-to-Speech responses.
- **Dialect & Code-Mix Support:** Understands mixed Hindi/English agricultural queries (e.g., *"Aaj Indore mandi mein gehu ka kya bhav hai?"*, *"Mere tamatar ke patte peele pad rahe hain"*).
- **High-Contrast Outdoor UI:** Minimalist single-button design with large visual summary cards alongside spoken audio.
- **Zero-Key Local Execution:** Runs 100% self-contained with zero external API keys required.

## Quick Start (One-Command Docker Run)
Make sure Docker and Docker Compose are installed, then run:

```bash
docker compose up --build
```

Once started, open your browser and visit:
`http://localhost:8080`
