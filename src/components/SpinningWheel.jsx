"use client"

import { useState } from "react"
import "../styles/spinning-wheel.css"
import WinnerModal from "./WinnerModal"

const SpinningWheel = () => {
  const prizes = [
    { name: "Sticker", fullName: "Sticker", color: "#E8F4F8", id: 0 },
    { name: "10 T", fullName: "10 Tickets", color: "#FFA500", id: 1 },
    { name: "200 T", fullName: "200 Tickets", color: "#FF6B6B", id: 2 },
    { name: "100 T", fullName: "100 Tickets", color: "#16A39D", id: 3 },
    { name: "500 T", fullName: "500 Tickets", color: "#FFA500", id: 4 },
    { name: "Try Again", fullName: "Try Again", color: "#E8F4F8", id: 5 },
    { name: "1000 T", fullName: "1000 Tickets", color: "#16A39D", id: 6 },
    { name: "Pen", fullName: "Pen", color: "#FF6B6B", id: 7 },
    { name: "100 ETB", fullName: "100 ETB Safaricom Card", color: "#FFA500", id: 8 },
    { name: "Sticker", fullName: "Sticker", color: "#E8F4F8", id: 9 },
    { name: "Try Again", fullName: "Try Again", color: "#FF6B6B", id: 10 },
    { name: "NB", fullName: "Notebook", color: "#16A39D", id: 11 },
    { name: "Nothing", fullName: "Nothing", color: "#E8F4F8", id: 12 },
  ]

  const [isSpinning, setIsSpinning] = useState(false)
  const [rotation, setRotation] = useState(0)
  const [winner, setWinner] = useState(null)

  const handleSpin = () => {
    if (isSpinning) return

    setIsSpinning(true)
    setWinner(null)

    const randomSpin = Math.floor(Math.random() * 1440) + 360
    const newRotation = rotation + randomSpin
    setRotation(newRotation)

    setTimeout(() => {
      const normalizedRotation = newRotation % 360
      const prizeIndex = Math.floor((360 - normalizedRotation) / (360 / prizes.length))
      const winningPrize = prizes[prizeIndex % prizes.length]
      setWinner(winningPrize)
      setIsSpinning(false)
    }, 3000)
  }

  return (
    <div className="">
      <div className="wheel-wrapper">
        <svg
          className={`spinning-wheel ${isSpinning ? "spinning" : ""}`}
          style={{ transform: `rotate(${rotation}deg)` }}
          viewBox="0 0 400 400"
          width="100%"
          height="100%"
          preserveAspectRatio="xMidYMid meet"
        >
          {prizes.map((prize, index) => {
            const sliceAngle = 360 / prizes.length
            const startAngle = (index * sliceAngle - 90) * (Math.PI / 180)
            const endAngle = ((index + 1) * sliceAngle - 90) * (Math.PI / 180)

            const x1 = 200 + 150 * Math.cos(startAngle)
            const y1 = 200 + 150 * Math.sin(startAngle)
            const x2 = 200 + 150 * Math.cos(endAngle)
            const y2 = 200 + 150 * Math.sin(endAngle)

            const largeArc = sliceAngle > 180 ? 1 : 0

            const pathData = [`M 200 200`, `L ${x1} ${y1}`, `A 150 150 0 ${largeArc} 1 ${x2} ${y2}`, "Z"].join(" ")

            const textAngle = (index * sliceAngle + sliceAngle / 2 - 90) * (Math.PI / 180)
            const textX = 200 + 100 * Math.cos(textAngle)
            const textY = 200 + 100 * Math.sin(textAngle)
            const textRotation = index * sliceAngle + sliceAngle / 2

            return (
              <g key={index}>
                <path d={pathData} fill={prize.color} stroke="#fff" strokeWidth="2" />
                <text
                  x={textX}
                  y={textY}
                  textAnchor="middle"
                  dominantBaseline="middle"
                  fill={prize.color === "#E8F4F8" || prize.color === "#FFA500" ? "#16A39D" : "#fff"}
                  fontSize="11"
                  fontWeight="bold"
                  transform={`rotate(${textRotation} ${textX} ${textY})`}
                  style={{ pointerEvents: "none" }}
                >
                  {prize.name}
                </text>
              </g>
            )
          })}

          <circle cx="200" cy="200" r="30" fill="#16A39D" stroke="#fff" strokeWidth="2" />
          <circle cx="200" cy="200" r="20" fill="#FFA500" />
        </svg>

        <div className="pointer"></div>
      </div>

      <button className="spin-button" onClick={handleSpin} disabled={isSpinning}>
        {isSpinning ? "SPINNING..." : "SPIN"}
      </button>

      <WinnerModal prize={winner} onClose={() => setWinner(null)} />
    </div>
  )
}

export default SpinningWheel
