import { Link } from "react-router-dom";

export default function Home() {
  return (
    <>
      <h1 className="p-3 text-2xl">بسم الله</h1>
      <p className="text-red-500">تطبيق منجز</p>
      <Link to="/focus">تركيز</Link>
    </>
  )
}