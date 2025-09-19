import { useState } from 'react'
import catImage from '../assets/images/cat.svg'
import './DancingCat.css'

function DancingCat() {
  const [isAnimating, setIsAnimating] = useState(true)

  const toggleAnimation = () => {
    setIsAnimating(!isAnimating)
  }

  return (
    <div className="dancing-cat-container">
      <div className={`cat-wrapper ${isAnimating ? 'dancing' : ''}`}>
        <img
          src={catImage}
          alt="Dancing Cat"
          className="cat-image"
        />
      </div>

      <div className="controls">
        <button onClick={toggleAnimation} className="dance-button">
          {isAnimating ? '⏸️ 멈추기' : '▶️ 춤추기'}
        </button>
        <p className="instruction">
          {isAnimating ? '고양이가 신나게 춤추고 있어요!' : '버튼을 눌러 고양이와 함께 춤춰보세요!'}
        </p>
      </div>
    </div>
  )
}

export default DancingCat