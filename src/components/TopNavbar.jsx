import { Link } from "react-router-dom";

export default function TopNavbar() {
  return (
    <nav>
      <Link to="/">رئيسية</Link>
      |
      <Link to="/focus">تركيز</Link>
      |
      <Link to="/goals">اهداف</Link>
    </nav>
  )
}