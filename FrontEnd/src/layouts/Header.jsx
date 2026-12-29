import { Link } from "react-router-dom";

function Header() {
  return (
    <header className="flex justify-between items-center border-b-2 border-[rgb(234,234,234)] p-2.5">
      <div className="flex">
        <Link to="/">
          <img src="divar.svg" alt="Divar-Logo" className="w-11 ml-10" />
        </Link>
        <span className="flex items-center text-gray-500 h-12">
          <img src="location.svg" />
          <p className="mr-1.5 text-sm">تهران</p>
        </span>
      </div>
      <div className="flex">
        <Link to="/auth">
          <span className="flex items-center text-gray-500 h-12">
            <img src="profile.svg" />
            <p className="mr-1.5 text-sm">دیوار من</p>
          </span>
        </Link>
        <Link to="/dashboard" className="bg-[#a62626] text-white h-10 w-20 leading-10 text-center rounded-sm mr-10 text-sm ">ثبت آگهی</Link>
      </div>
    </header>
  );
}

export default Header;
