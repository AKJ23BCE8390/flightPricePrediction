import "./Header.css"

function Header() {
  return (
    <header className="header">
      <div className="logo">✈️ FlightPredict</div>
      <nav className="nav">
        <a href="/">Home</a>
        <a href="#features">Features</a>
        <a href="#predict">Predict</a>
      </nav>
    </header>
  )
}

export default Header
