function CustomPopup({ message, onClose }) {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-[100]">
      <div className="bg-white rounded-lg p-6 max-w-sm w-full mx-4 text-center relative">
        <div 
          className="text-lg mb-4"
          dangerouslySetInnerHTML={{ __html: message }}
        />
        <button
          onClick={onClose}
          className="bg-green-600 text-white px-4 py-2 rounded-full hover:bg-green-700 transition transform hover:scale-105"
        >
          Đóng
        </button>
      </div>
    </div>
  )
}

export default CustomPopup