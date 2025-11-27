"use client"

const WinnerModal = ({ prize, onClose }) => {
  if (!prize) return null

  return (
    <div className="winner-modal-overlay" onClick={onClose}>
      <div className="winner-modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div className="celebration-icon">🎉</div>
        </div>

        <div className="modal-body">
          <h2 className="modal-title">Congratulations!</h2>
          <p className="modal-subtitle">You won!</p>

          <div className="prize-display">
            <p className="prize-name">{prize.fullName}</p>
          </div>

          <p className="modal-message">Amazing! Come collect your prize.</p>
        </div>

        <div className="modal-footer">
          <button className="close-btn" onClick={onClose}>
            Continue
          </button>
        </div>
      </div>
    </div>
  )
}

export default WinnerModal
