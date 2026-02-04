# 📖 Story Teller

An AI-powered story generation web application that creates unique stories based on user-defined parameters. Users can select a genre, character type, and provide a custom plot twist to generate creative narratives using GPT-2.

![Python](https://img.shields.io/badge/Python-3.8+-blue.svg)
![React](https://img.shields.io/badge/React-19-61DAFB.svg)
![FastAPI](https://img.shields.io/badge/FastAPI-0.128-009688.svg)
![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178C6.svg)

## ✨ Features

- **Genre Selection**: Choose from 8 different genres (Action, Adventure, Fantasy, Sci-Fi, Horror, Romance, Thriller, Comedy)
- **Character Types**: Select character archetypes (Hero, Villain, Sidekick, Love Interest, Mentor, Antagonist, Supporting Character)
- **Custom Plot Twists**: Add your own creative plot twist to make each story unique
- **AI-Powered Generation**: Uses Hugging Face's GPT-2 model for text generation
- **Responsive UI**: Clean Bootstrap-based interface with real-time story display
- **Markdown Support**: Stories are rendered with full Markdown formatting

## 🏗️ Architecture

```
Story Teller/
├── backend/                 # FastAPI Python backend
│   ├── story/
│   │   ├── __init__.py
│   │   └── generator.py     # GPT-2 story generation logic
│   ├── main.py              # Application entry point
│   ├── server.py            # FastAPI routes and CORS config
│   └── requirements.txt     # Python dependencies
├── frontend/                # React TypeScript frontend
│   ├── src/
│   │   ├── App.tsx          # Main application component
│   │   ├── App.css          # Styles
│   │   └── main.tsx         # React entry point
│   ├── package.json         # Node.js dependencies
│   └── vite.config.ts       # Vite configuration
├── .gitignore
└── README.md
```

## 🚀 Getting Started

### Prerequisites

- **Python 3.8+**
- **Node.js 18+**
- **npm** or **yarn**

### Backend Setup

1. Navigate to the backend directory:

   ```bash
   cd backend
   ```

2. Create and activate a virtual environment:

   ```bash
   python -m venv venv

   # Windows
   venv\Scripts\activate

   # macOS/Linux
   source venv/bin/activate
   ```

3. Install Python dependencies:

   ```bash
   pip install -r requirements.txt
   ```

4. Start the backend server:

   ```bash
   python main.py
   ```

   The API will be available at `http://localhost:8000`

### Frontend Setup

1. Navigate to the frontend directory:

   ```bash
   cd frontend
   ```

2. Install Node.js dependencies:

   ```bash
   npm install
   ```

3. Start the development server:

   ```bash
   npm run dev
   ```

   The application will be available at `http://localhost:5173`

## 📡 API Endpoints

### `GET /`

Health check endpoint.

**Response:**

```json
{
  "message": "Hello World"
}
```

### `POST /generate`

Generate a story based on provided parameters.

**Request Body:**

```json
{
  "genre": "fantasy",
  "character": "hero",
  "plot_twist": "the hero discovers they are the villain's lost sibling"
}
```

**Response:**

```json
{
  "story": "Generated story text..."
}
```

## 🛠️ Tech Stack

### Backend

- **FastAPI** - Modern, fast web framework for building APIs
- **Uvicorn** - ASGI server implementation
- **Transformers** - Hugging Face library for NLP models
- **PyTorch** - Deep learning framework
- **Pydantic** - Data validation using Python type annotations

### Frontend

- **React 19** - UI library
- **TypeScript** - Type-safe JavaScript
- **Vite** - Next-generation frontend build tool
- **Bootstrap 5** - CSS framework
- **React Bootstrap** - Bootstrap components for React
- **React Markdown** - Markdown renderer for React

## 🎮 Usage

1. Open the application in your browser
2. Select a **Genre** from the dropdown menu
3. Choose a **Character** type
4. Enter a custom **Plot Twist** in the text area
5. Click **Create Story** to generate your unique story
6. View your generated story on the right side of the screen
7. Click **Recreate Story** to generate a new version or **Reset** to start over

## ⚠️ Notes

- The first story generation may take longer as the GPT-2 model needs to be downloaded (~500MB)
- Story quality depends on the GPT-2 model's capabilities
- Generated stories are limited to 1000 tokens

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🙏 Acknowledgments

- [Hugging Face](https://huggingface.co/) for the Transformers library and GPT-2 model
- [FastAPI](https://fastapi.tiangolo.com/) for the excellent web framework
- [React](https://react.dev/) for the frontend library
