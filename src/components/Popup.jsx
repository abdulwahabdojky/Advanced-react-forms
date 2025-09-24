

function Popup({ message, onClose }) {
  if (!message) return null;

  return (
    <div className="popup">
      <p>{message}</p>
      <button onClick={onClose}>X</button>
    </div>
  );
}

export default Popup;
