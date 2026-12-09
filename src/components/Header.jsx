import { Link, NavLink } from "react-router-dom";
import Logo from "./Logo.jsx";

const navItems = [
  ["/", "Beranda"],
  ["/target", "Target OJT"],
  ["/tugas", "Tugas tim"],
  ["/siswa", "Daftar siswa"],
];

export default function Header() {
  return (
    <header>
      <div className="w">
        <Link to="/">
          <Logo />
        </Link>
        <nav aria-label="Navigasi utama">
          {navItems.map(([to, label]) => (
            <NavLink
              key={to}
              to={to}
              end={to === "/"}
              className={({ isActive }) => (isActive ? "on" : "")}
            >
              {label}
            </NavLink>
          ))}
        </nav>
        <span className="tag">ON THE JOB TRAINING</span>
      </div>
    </header>
  );
}
