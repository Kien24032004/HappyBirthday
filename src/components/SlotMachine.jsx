function SlotMachine({ numbers, spinning, onLeverPull }) {
  return (
    <div className="relative w-96 h-96 mx-auto mt-8">
      {/* Slot machine nền nằm trên lever */}
      <img
        src="/slot-machine.png"
        alt="Slot Machine"
        className="absolute top-0 left-0 w-full h-full object-contain z-10 pointer-events-none"
      />

      {/* Lever nằm dưới slot machine */}
      <img
        src="/lever.png"
        alt="Lever"
        className={`absolute top-0 left-0 w-full h-full object-contain z-0 cursor-pointer ${
          spinning ? 'lever-pulling' : ''
        }`}
        onClick={onLeverPull}
      />

      {/* Các con số nằm trên cùng */}
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 flex space-x-4 z-20">
        {numbers.map((num, index) => (
          <div
            key={index}
            className={`w-14 h-20 bg-white text-black font-bold text-2xl md:text-3xl flex items-center justify-center rounded-md border-2 border-yellow-400 ${
              spinning ? 'spinning glow' : 'glow'
            }`}
          >
            {spinning ? '🎰' : num}
          </div>
        ))}
      </div>
    </div>
  )
}

export default SlotMachine

