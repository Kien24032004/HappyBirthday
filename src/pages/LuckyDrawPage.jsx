import { useState, useEffect, useRef } from 'react' // Thêm useEffect và useRef
import confetti from 'canvas-confetti'
import SlotMachine from '../components/SlotMachine'
import CustomPopup from '../components/CustomPopup'

function LuckyDrawPage() {
  const [result, setResult] = useState(null)
  const [resultNumbers, setResultNumbers] = useState([])
  const [isSpinning, setIsSpinning] = useState(false)
  const [initialNumbers] = useState([9, 9, 9])
  
  // Biến trạng thái: Theo dõi đã quay/kéo cần gạt lần nào chưa
  const [hasSpun, setHasSpun] = useState(false) 
  
  const [showPopup, setShowPopup] = useState(false)
  const [popupMessage, setPopupMessage] = useState('')
    
  // 1. THÊM REF CHO ÂM THANH VỖ TAY
  const cheerAudioRef = useRef(null);

  const getResultNumbers = () => {
    let total = Math.floor(Math.random() * (500 - 300 + 1)) + 300
    return total.toString().padStart(3, '0').split('').map(Number)
  }

  // Hàm xử lý quay số CHỈ DÙNG CHO CẦN GẠT
  const startSpin = () => {
    // KHÓA: Nếu đang quay hoặc đã quay xong, thoát
    if (isSpinning || hasSpun) return;

    setIsSpinning(true)
    setResult(null)
    setHasSpun(true) // Đặt trạng thái đã quay xong để khóa cả nút/cần gạt

    setTimeout(() => {
      const digits = getResultNumbers()
      setResultNumbers(digits)
      const finalResult = parseInt(digits.join(''))
      setResult(finalResult)
      setIsSpinning(false)
      
      confetti({
        particleCount: 200,
        spread: 100,
        origin: { y: 0.6 },
      })
      
      // 3. PHÁT ÂM THANH VỖ TAY SAU KHI NỔ PHÁO HOA
      if (cheerAudioRef.current) {
          cheerAudioRef.current.volume = 0.8; // Điều chỉnh âm lượng (ví dụ: 80%)
          cheerAudioRef.current.play().catch(e => console.log("Không thể phát âm thanh vỗ tay."));
      }

    }, 3000)
  }

  // Hàm xử lý khi kéo cần gạt (sẽ gọi startSpin nếu chưa quay)
  const handleLeverPull = () => {
    startSpin()
  }

  // HÀM MỚI: Xử lý khi nhấn nút (CHỈ HIỆN THÔNG BÁO TROLL)
  const handleTrollButtonClick = () => {
    if (hasSpun) return; // Nếu đã quay rồi thì không làm gì nữa
    
    setPopupMessage('Bị tao lừa rồi nha haha, tìm cách quay đi nào 😉')
    setShowPopup(true)
  }

  return (
    <div
      className="flex flex-col justify-center items-center text-center relative gap-1 text-center max-w-md z-10"
    >
      {/* 2. THẺ AUDIO CHO ÂM THANH VỖ TAY */}
      <audio ref={cheerAudioRef} hidden>
        <source src="/short-crowd-cheer-6713.mp3" type="audio/mp3" />
        Trình duyệt của bạn không hỗ trợ audio.
      </audio>

      <h1 className="text-4xl md:text-6xl font-bold text-pink-500 drop-shadow-lg mb-2">
        QUAY SỐ <br/> MAY MẮN
      </h1>
      <p className="text-lg md:text-xl text-pink-700 mx-20">
        Quay chơi trúng thiệt, vận may không ngừng đến! 💰
      </p>
      
      <SlotMachine
        numbers={result ? resultNumbers : initialNumbers}
        spinning={isSpinning}
        onLeverPull={handleLeverPull} 
        disabled={hasSpun} // Vô hiệu hóa cần gạt nếu đã quay
      />

      {/* Logic nút: Chỉ hiển thị nút nếu chưa quay và không đang quay */}
      {!hasSpun && !isSpinning && (
        <button
          // Gọi hàm TROLL khi nhấn nút
          onClick={handleTrollButtonClick} 
          className="mt-2 bg-pink-600 text-white font-bold py-3 px-8 rounded-full text-xl hover:bg-pink-700 transition transform hover:scale-105 relative z-50"
        >
          QUAY SỐ!
        </button>
      )}
      
      {/* Hiển thị kết quả */}
      {result && (
        <div className="mt-4 animate-fadeIn">
          <p className="text-xl md:text-3xl text-pink-500 font-bold mt-1">
            Chúc mừng! Bro nhận được {result}k! 🎉
          </p>
          <p className="text-lg text-pink-700 mt-1">
            Chụp lại màn hình đê chuyển khoản liền nè! 💸
          </p>
        </div>
      )}
      
      {/* Thông báo đã hết lượt */}
      {hasSpun && !isSpinning && !result && (
         <p className="text-lg md:text-xl text-gray-500 mt-2">Đã hết lượt quay!</p>
      )}

      {/* Component CustomPopup được dùng để hiện thông báo troll */}
      {showPopup && (
        <CustomPopup
          message={popupMessage}
          onClose={() => setShowPopup(false)}
        />
      )}
    </div>
  )
}

export default LuckyDrawPage