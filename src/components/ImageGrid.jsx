import React from 'react';

// Component này hiển thị các chữ "HAPPY BIRTHDAY" bay lượn ngẫu nhiên khắp nơi
function ImageGrid() {
  const message = "HAPPY BIRTHDAY";
  const colors = ["#FF69B4", "#FFD700", "#ADFF2F", "#87CEEB", "#FF6347"]; // Các màu sắc cho chữ cái
  
  // Tổng số lượng chữ cái, bao gồm cả dấu cách
  const characters = message.split('');

  // Tạo một mảng các chữ cái, mỗi chữ cái sẽ có hiệu ứng riêng
  const floatingCharacters = characters.map((char, index) => {
    // Bỏ qua dấu cách trong chuỗi "HAPPY BIRTHDAY"
    if (char === ' ') return null; 

    // Vị trí ngẫu nhiên ban đầu (0-95% viewport)
    const x = Math.random() * 95;
    const y = Math.random() * 95;
    
    // Độ trễ và thời gian cho animation (dài hơn để chuyển động mượt mà)
    const delay = Math.random() * 5; // 0-5 giây delay
    const duration = Math.random() * 5 + 5;
    
    // Kích thước và góc xoay ngẫu nhiên
    const size = Math.random() * 1 + 1.5; // Kích thước chữ 1.5rem - 2.5rem
    const rotation = Math.random() * 360; // Góc xoay ban đầu
    
    // Biên độ di chuyển ngẫu nhiên cho animation
    const dx = Math.random() * 20 - 10; // -10vw đến 10vw
    const dy = Math.random() * 20 - 10; // -10vh đến 10vh

    return (
      <span
        key={index}
        className="floating-char"
        style={{
          position: 'absolute',
          left: `${x}vw`,
          top: `${y}vh`,
          color: colors[index % colors.length], 
          fontSize: `${size}rem`,
          fontWeight: 'bold',
          opacity: 0.8,
          zIndex: 999, 
          // Truyền các biến ngẫu nhiên vào CSS
          '--initial-rotation': `${rotation}deg`,
          '--float-delay': `${delay}s`,
          '--float-duration': `${duration}s`,
          '--float-dx': `${dx}vw`,
          '--float-dy': `${dy}vh`,
        }}
      >
        {char}
      </span>
    );
  });

  return (
    <div style={{ position: 'fixed', inset: 0, pointerEvents: 'none', overflow: 'hidden' }}>
      {floatingCharacters}

      {/* CSS cho hiệu ứng bay ngẫu nhiên */}
      {/* Vui lòng dán CSS này vào file CSS toàn cục (index.css/App.css) */}
      <style jsx>{`
        /* Animation mới: floatRandom */
        @keyframes floatRandom {
          0% {
            transform: translate(0, 0) rotate(var(--initial-rotation));
          }
          50% {
            /* Di chuyển ngẫu nhiên và xoay nhẹ ở giữa chừng */
            transform: translate(var(--float-dx), var(--float-dy)) 
                       rotate(calc(var(--initial-rotation) + 15deg));
          }
          100% {
            /* Di chuyển về vị trí đối xứng hoặc gần vị trí ban đầu */
            transform: translate(calc(var(--float-dx) * -1), calc(var(--float-dy) * -1)) 
                       rotate(calc(var(--initial-rotation) - 15deg));
          }
        }

        .floating-char {
          /* Sử dụng animation mới và chạy infinite, alternate để tạo hiệu ứng lượn sóng */
          animation: floatRandom var(--float-duration) ease-in-out var(--float-delay) infinite alternate;
        }
      `}</style>
    </div>
  );
}

export default ImageGrid;