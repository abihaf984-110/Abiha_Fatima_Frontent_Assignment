# Pipeline Builder - Full Stack Application

A sophisticated visual pipeline builder built with React and FastAPI that allows users to create, visualize, and analyze data processing pipelines through an intuitive drag-and-drop interface.

## 🚀 Features

- **Visual Pipeline Editor**: Drag-and-drop interface using React Flow
- **12 Node Types**: Input, LLM, Output, Text, Logger, Formatter, Merge, Delay, Conditional, Transform, Filter, Aggregator, Converter
- **Real-time Analysis**: Backend pipeline validation with DAG detection
- **Professional UI/UX**: Modern design with smooth animations
- **Full-Stack Architecture**: React frontend with FastAPI backend

## 🏗️ Architecture

```
frontend_technical_assessment/
├── frontend/           # React SPA
│   ├── src/
│   │   ├── App.js     # Main application
│   │   ├── ui.js      # Canvas and drag-drop
│   │   ├── toolbar.js # Node palette
│   │   ├── nodes/     # 12 node types
│   │   └── store.js   # Zustand state management
└── backend/           # FastAPI server
    ├── main.py        # Pipeline analysis API
    └── requirements.txt
```

## 🛠️ Technology Stack

### Frontend
- **React 18** - Modern UI framework
- **React Flow** - Node-based visual editor
- **Zustand** - Lightweight state management
- **CSS3** - Custom styling and animations

### Backend
- **FastAPI** - Modern Python web framework
- **Pydantic** - Data validation
- **CORS** - Cross-origin resource sharing

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ and npm
- Python 3.8+
- Git

### Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd Vs
   ```

2. **Frontend Setup**
   ```bash
   cd frontend_technical_assessment/frontend
   npm install
   npm start
   ```
   The frontend will be available at `http://localhost:3000`

3. **Backend Setup**
   ```bash
   cd backend
   pip install -r requirements.txt
   python main.py
   ```
   The backend API will be available at `http://localhost:8000`

## 📖 Usage

1. **Build Pipelines**: Drag nodes from the toolbar onto the canvas
2. **Connect Nodes**: Create connections between nodes by dragging from handles
3. **Configure Nodes**: Click on nodes to configure their properties
4. **Analyze Pipeline**: Click "Analyze Pipeline" to validate and get insights

## 🔧 Available Nodes

### Core Nodes
- **Input**: Data entry point
- **LLM**: Language model integration
- **Output**: Data exit point
- **Text**: Text processing
- **Logger**: Debug logging
- **Formatter**: Data formatting
- **Merge**: Combine multiple inputs
- **Delay**: Time-based delays

### Processing Nodes
- **Conditional**: Logic branching
- **Transform**: Data transformation
- **Filter**: Data filtering
- **Aggregator**: Data aggregation
- **Converter**: Format conversion

## 📊 Pipeline Analysis

The backend provides comprehensive pipeline analysis:
- **Node Count**: Total nodes in the pipeline
- **Edge Count**: Total connections
- **DAG Validation**: Checks for cycles using Kahn's algorithm

## 🎯 API Endpoints

### `POST /pipelines/parse`
Analyzes a pipeline and returns:
```json
{
  "num_nodes": 5,
  "num_edges": 4,
  "is_dag": true
}
```

## 🔮 Future Enhancements

- [ ] Pipeline execution engine
- [ ] Advanced node types (Database, API connectors)
- [ ] Export/Import functionality
- [ ] Real-time collaboration
- [ ] Pipeline templates
- [ ] Performance analytics

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 📞 Contact

Feel free to reach out with questions or collaboration opportunities!

---

**Built with ❤️ using React, FastAPI, and modern web technologies**
