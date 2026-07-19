function ErrorMessage({ message }) {
  // App.jsx decides the error message; this component only displays it.
  return <p className="error-message">{message}</p>
}

export default ErrorMessage
