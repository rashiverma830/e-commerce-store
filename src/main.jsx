import React, { Component } from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App.jsx'
import './index.css'
import { CartProvider } from './hooks/useCart'

class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null, errorInfo: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error("React ErrorBoundary caught error:", error, errorInfo);
    this.setState({ errorInfo });
  }

  render() {
    if (this.state.hasError) {
      return (
        <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '24px', fontFamily: 'sans-serif', backgroundColor: '#0a0a0a', color: '#fff' }}>
          <div style={{ maxWidth: '600px', width: '100%', textAlign: 'center' }}>
            <span style={{ fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.2em', color: '#888' }}>LuxeStore Atelier</span>
            <h1 style={{ fontSize: '24px', marginTop: '8px', marginBottom: '16px', color: '#fff', fontWeight: 700 }}>Something went wrong</h1>
            <p style={{ fontSize: '13px', color: '#aaa', marginBottom: '20px' }}>
              An unexpected error occurred while loading this view.
            </p>
            <pre style={{ textAlign: 'left', overflowX: 'auto', padding: '16px', background: '#161616', border: '1px solid #333', borderRadius: '12px', fontSize: '12px', color: '#ff7875', marginBottom: '24px' }}>
              {this.state.error?.toString()}
            </pre>
            <div style={{ display: 'flex', gap: '12px', justifyContent: 'center' }}>
              <button 
                onClick={() => window.location.reload()}
                style={{ padding: '10px 22px', borderRadius: '9999px', background: '#222', color: '#fff', border: '1px solid #444', fontWeight: 600, fontSize: '13px', cursor: 'pointer' }}
              >
                Reload Page
              </button>
              <button 
                onClick={() => window.location.href = '/'}
                style={{ padding: '10px 22px', borderRadius: '9999px', background: '#fff', color: '#000', border: 'none', fontWeight: 600, fontSize: '13px', cursor: 'pointer' }}
              >
                Return to Home
              </button>
            </div>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <ErrorBoundary>
      <BrowserRouter>
        <CartProvider>
          <App />
        </CartProvider>
      </BrowserRouter>
    </ErrorBoundary>
  </React.StrictMode>,
)
