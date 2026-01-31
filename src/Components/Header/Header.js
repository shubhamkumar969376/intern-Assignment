import "./Header.css";
import { FiSearch, FiBell, FiChevronDown } from "react-icons/fi";

export default function Header() {
  return (
    <header className="header">
      <div className="header-left">
        <FiSearch />
        <input placeholder="Search..." />
      </div>

      <div className="header-right">
        <FiBell />
        <div className="profile">
          <img src="https://i.pravatar.cc/40" alt="user" />
          <span>Maxbert</span>
          <FiChevronDown />
        </div>
      </div>
    </header>
  );
}
