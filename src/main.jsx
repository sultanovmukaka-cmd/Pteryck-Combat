import React from 'react'
import ReactDOM from 'react-dom/client'
import { RouterProvider } from 'react-router-dom'
import router from './router'
import { GameProvider } from './context/GameContext'
import './index.css'

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props)
    this.state = { error: null }
  }

  static getDerivedStateFromError(error) {
    return { error }
  }

  render() {
    if (this.state.error) {
      return (
        <div className="min-h-screen bg-[#1a1033] text-white flex items-center justify-center p-6">
          <div className="max-w-md w-full bg-white/10 border border-white/15 rounded-2xl p-5 space-y-3 text-center">
            <h1 className="text-xl font-bold text-rose-400">Что-то пошло не так</h1>
            <p className="text-sm text-white/80 break-words">
              {this.state.error.message || 'Непредвиденная ошибка приложения'}
            </p>
            <button
              className="btn btn-primary btn-sm"
              onClick={() => window.location.reload()}
            >
              Перезагрузить
            </button>
          </div>
        </div>
      )
    }
    return this.props.children
  }
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <GameProvider>
      <ErrorBoundary>
        <RouterProvider router={router} />
      </ErrorBoundary>
    </GameProvider>
  </React.StrictMode>
)
