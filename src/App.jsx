import "./App.css"
import SpinningWheel from "./components/SpinningWheel"
import logo from "../public/logo.png"
function App() {
  return (
    <>
      <div className="app-container">
        <img src={logo} alt="AASTU Charity Logo" className="charity-logo" />
        <h1>Charity Spin the Wheel</h1>
        <p className="subtitle">Test your luck and win amazing prizes!</p>
        <SpinningWheel />
      </div>
    </>
  )
}

export default App
