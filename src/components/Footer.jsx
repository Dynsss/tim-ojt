import Logo from "./Logo.jsx";

export default function Footer() {
  return (
    <footer style={{ borderTop: "1px solid var(--line)" }}>
      <div className="w">
        <Logo footer />
        <span className="sm">Belajar, berkolaborasi, dan tumbuh bersama.</span>
        <span className="sm">Prototipe proyek • Data contoh</span>
      </div>
    </footer>
  );
}
