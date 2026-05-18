/** Reusable loading spinner */
export default function Loader({ size = 36, style = {} }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', ...style }}>
      <div
        className="spinner"
        style={{ width: size, height: size }}
        aria-label="Loading..."
      />
    </div>
  );
}
