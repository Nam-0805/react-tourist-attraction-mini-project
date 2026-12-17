function StatusMessage({ children, isError = false }) {
  return (
    <p className={`text-center ${isError ? "text-red-500" : "text-gray-400"}`}>
      {children}
    </p>
  );
}

export default StatusMessage;
