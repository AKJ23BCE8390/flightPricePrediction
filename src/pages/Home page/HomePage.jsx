import { useState } from "react"
import Header from "../../components/Header"
import Footer from "../../components/Footer"
import "./HomePage.css"

function HomePage() {
  const [formData, setFormData] = useState({
    airline: "",
    source: "",
    destination: "",
    stops: "",
    duration: "",
    daysLeft: ""
  })

  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const [predictedPrice, setPredictedPrice] = useState(null)

  function handleChange(e) {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  async function handlePredict(e) {
    e.preventDefault()
    setError("")
    setPredictedPrice(null)

    // ✅ Validation
    if (formData.source === formData.destination) {
      setError("Source and destination cannot be the same.")
      return
    }

    try {
      setLoading(true)

      const response = await fetch(
        "https://flightpriceapi-nnxv.onrender.com/predict",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            airline: formData.airline,
            source_city: formData.source,
            destination_city: formData.destination,
            stops: formData.stops,          // "zero" | "one" | "two_or_more"
            duration: Number(formData.duration),
            days_left: Number(formData.daysLeft)
          })
        }
      )

      if (!response.ok) {
        throw new Error("Prediction failed. Please try again.")
      }

      const data = await response.json()
      setPredictedPrice(data.predicted_price)

    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  const minPrice = predictedPrice
    ? Math.round(predictedPrice * 0.9)
    : null

  const maxPrice = predictedPrice
    ? Math.round(predictedPrice * 1.1)
    : null

  return (
    <>
      <Header />

      <main className="home-container">
        <h1 className="page-title">Flight Price Prediction</h1>

        <form className="prediction-form" onSubmit={handlePredict}>
          <div className="form-group">
            <label>Airline</label>
            <select name="airline" onChange={handleChange} required>
              <option value="">Select Airline</option>
              <option>Vistara</option>
              <option>IndiGo</option>
              <option>Air_India</option>
              <option>SpiceJet</option>
            </select>
          </div>

          <div className="form-group">
            <label>Source City</label>
            <select name="source" onChange={handleChange} required>
              <option value="">Select Source</option>
              <option>Delhi</option>
              <option>Mumbai</option>
              <option>Bangalore</option>
              <option>Chennai</option>
            </select>
          </div>

          <div className="form-group">
            <label>Destination City</label>
            <select name="destination" onChange={handleChange} required>
              <option value="">Select Destination</option>
              <option>Delhi</option>
              <option>Mumbai</option>
              <option>Bangalore</option>
              <option>Chennai</option>
            </select>
          </div>

          <div className="form-group">
            <label>Stops</label>
            <select name="stops" onChange={handleChange} required>
              <option value="">Select Stops</option>
              <option value="zero">Non-stop</option>
              <option value="one">1 Stop</option>
              <option value="two_or_more">2+ Stops</option>
            </select>
          </div>

          <div className="form-group">
            <label>Duration (hours)</label>
            <input
              type="number"
              name="duration"
              step="0.1"
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Days Left</label>
            <input
              type="number"
              name="daysLeft"
              onChange={handleChange}
              required
            />
          </div>

          <button className="primary-btn" type="submit" disabled={loading}>
            {loading ? "Predicting..." : "Predict Price"}
          </button>
        </form>

        {error && <p className="error-msg">{error}</p>}

        {predictedPrice !== null && (
          <div className="result-card">
            <h2>Predicted Price</h2>
            <p className="price">₹{Math.round(predictedPrice)}</p>
            <p className="range">
              Expected Range: ₹{minPrice} – ₹{maxPrice}
            </p>
          </div>
        )}
      </main>

     
    </>
  )
}

export default HomePage
