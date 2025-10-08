import { useEffect, useRef, useState } from 'react'
import confetti from 'canvas-confetti'
import ImageGrid from '../components/ImageGrid'

function BirthdayPage({ onNavigate }) {
  const avatarRef = useRef(null)
  const [avatarPos, setAvatarPos] = useState({
    top: '50%',
    height: 0,
    width: 0,
    left: 0,
  })

  useEffect(() => {
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 },
    })

    const updateAvatarPos = () => {
      if (avatarRef.current) {
        const rect = avatarRef.current.getBoundingClientRect()
        setAvatarPos({
          top: `${rect.top + window.scrollY}px`,
          height: `${rect.height}px`,
          width: rect.width,
          left: rect.left,
        })
      }
    }

    updateAvatarPos()
    window.addEventListener('resize', updateAvatarPos)
    return () => window.removeEventListener('resize', updateAvatarPos)
  }, [])

  return (
    <div className="relative flex justify-center p-4 w-full max-w-5xl mx-auto">
      <ImageGrid
        side="left"
        avatarTop={avatarPos.top}
        avatarHeight={avatarPos.height}
        avatarLeft={avatarPos.left}
        avatarWidth={avatarPos.width}
      />
      <div className="text-center max-w-md z-10">
        <h1 className="text-4xl md:text-6xl font-bold text-pink-600 drop-shadow-lg animate-pulse">
          CHÚC MỪNG <br /> SINH NHẬT!
        </h1>
        <p className="text-lg md:text-xl text-pink-700 mt-4">
          Chúc bro đẹp zai đang ở trước màn hình tuổi mới luôn đẹp zai, tiền xài vô tận để bao nuôi anh em, vận may liên tục đến 🫶
        </p>
        <img
          ref={avatarRef}
          src="https://multilanguage.edu.vn/public/upload/2025/01/meme-tang-hoa-34.webp"
          alt="Meme"
          className="mt-6 rounded-full border-4 border-pink-700 mx-auto w-32 h-32 md:w-40 md:h-40"
        />
        <button
          onClick={onNavigate}
          className="mt-8 bg-pink-600 text-white font-bold py-2 px-4 rounded-full hover:bg-pink-700 transition transform hover:scale-105"
        >
          Nhận Quà Nào! 🎁
        </button>
      </div>
      <ImageGrid
        side="right"
        avatarTop={avatarPos.top}
        avatarHeight={avatarPos.height}
        avatarLeft={avatarPos.left}
        avatarWidth={avatarPos.width}
      />
    </div>
  )
}

export default BirthdayPage
