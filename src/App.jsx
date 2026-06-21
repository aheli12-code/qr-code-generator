import { useState, useRef } from 'react'
import { QRCodeCanvas } from 'qrcode.react'
import './App.css'

function App() {
  const [text, setText] = useState('')
  const qrRef = useRef(null)

  const downloadQR = () => {
    const canvas = qrRef.current.querySelector('canvas')
    if (!canvas) return
    const url = canvas.toDataURL('image/png')
    const link = document.createElement('a')
    link.href = url
    link.download = 'qrcode.png'
    link.click()
  }

  return (
    <div className="page">
      <main className="card">
        <h1>QR Code Generator</h1>
        <p className="subtitle">Type any text or link below to generate a scannable QR code instantly.</p>

        <input
          type="text"
          placeholder="Enter text or URL..."
          value={text}
          onChange={(e) => setText(e.target.value)}
          className="input"
        />

        <div className="qr-box" ref={qrRef}>
          {text ? (
            <QRCodeCanvas value={text} size={220} level="H" includeMargin={true} />
          ) : (
            <p className="placeholder">Your QR code will appear here</p>
          )}
        </div>

        <button className="download-btn" onClick={downloadQR} disabled={!text}>
          Download QR Code
        </button>

        <hr className="divider" />

        <a href="https://digitalheroesco.com" target="_blank" rel="noopener noreferrer" className="dh-btn">
          Built for Digital Heroes
        </a>

        <footer className="footer">
          <p><strong>Aheli Ghosh</strong></p>
          <p>ahelighosh252@gmail.com</p>
        </footer>
      </main>
    </div>
  )
}

export default App