export default function Logo({ footer = false }) {
  return (
    <span className="logo" style={footer ? { fontSize: 15 } : undefined}>
      ojt <span>/ Toco</span>
    </span>
  );
}
