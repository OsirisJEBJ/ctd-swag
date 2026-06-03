 function AuthDialog({ children, onClose }) {
  return (
    <div className="authDialogOverlay">
      <div className="authDialog">
        <button className="closeButton" onClick={onClose}>
          ✕
        </button>
        {children}
      </div>
    </div>
  );
}

export default AuthDialog;
