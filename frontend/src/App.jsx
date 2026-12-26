import { useState } from "react"

function App() {
  const [date, setDate] = useState("")
  const [result, setResult] = useState("")

  async function handleCheck() {
    if (!date) {
      alert("Please select a date")
      return
    }

    const [year, month, day] = date.split("-")

    try {
  const response = await fetch(
    `https://smart-appointment-planner.onrender.com/check-appointment?year=${year}&month=${month}&date=${day}`
  )

      if (!response.ok) {
        throw new Error("API request failed")
      }

      const data = await response.json()

      setResult(`${data.weekday} - ${data.status}`)
    } catch (error) {
      setResult("Unable to connect to backend")
    }
  }

  return (
    <div>
      <h1>Smart Appointment Planner</h1>

      <input
        type="date"
        value={date}
        onChange={(e) => {
          setDate(e.target.value)
          setResult("")
        }}
      />

      <button onClick={handleCheck}>
        Check Appointment
      </button>

      <p>Selected Date: {date}</p>
      <h2>{result}</h2>
    </div>
  )
}

export default App