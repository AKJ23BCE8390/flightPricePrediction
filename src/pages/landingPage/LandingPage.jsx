import Header from "../../components/Header"
import Footer from "../../components/Footer"
import "./LandingPage.css"
import { Link } from "react-router-dom"

function LandingPage() {
  return (
    <>
      <Header />

      <main className="landing-container">

        {/* HERO */}
        <section className="hero">
          <h1>Flight Price Prediction</h1>
          <p>
            Predict flight ticket prices using machine learning and make smarter
            booking decisions.
          </p>
          <Link to={'/predict'}><button className="cta-btn">Start Prediction</button></Link>
        </section>
        <br/>

        {/* FEATURES */}
        <h2 className="section-title">Why Use Our Predictor?</h2>
        <section className="features" id="features">
          
          <div className="feature-grid">
            <div className="feature-card">
              <h3>✈️ Airline Factors</h3>
              <p>Analyzes airline, stops, route, and travel duration.</p>
            </div>

            <div className="feature-card">
              <h3>📊 ML Powered</h3>
              <p>Trained on real flight price datasets for accuracy.</p>
            </div>

            <div className="feature-card">
              <h3>💰 Cost Savings</h3>
              <p>Helps users book flights at the most economical time.</p>
            </div>
          </div>
        </section>

        {/* HOW IT WORKS */}
        <section className="how-it-works">
          <h2 className="section-title">How It Works</h2>

          <div className="steps">
            <div className="step">
              <span>1</span>
              <p>Enter flight details such as source, destination, airline, and date.</p>
            </div>

            <div className="step">
              <span>2</span>
              <p>The ML model processes inputs and analyzes pricing trends.</p>
            </div>

            <div className="step">
              <span>3</span>
              <p>Get an estimated flight price instantly.</p>
            </div>
          </div>
        </section>

        {/* MODEL INPUTS */}
        <section className="inputs">
          <h2 className="section-title">Prediction Parameters</h2>

          <ul className="input-list">
            <li>✔ Airline</li>
            <li>✔ Source City</li>
            <li>✔ Destination City</li>
            <li>✔ Number of Stops</li>
            <li>✔ Journey Duration</li>
            <li>✔ Days Left to Travel</li>
          </ul>
        </section>


        {/* CALL TO ACTION */}
        <section className="cta-section" id="predict">
          <h2>Ready to Predict Your Flight Price?</h2>
          <p>Enter your journey details and get instant predictions.</p>
          <Link to={'/predict'}><button className="cta-btn">Predict Now</button></Link>
        </section>

      </main>

      <Footer />
    </>
  )
}

export default LandingPage
