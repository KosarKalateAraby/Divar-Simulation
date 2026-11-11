/* eslint-disable react/prop-types */
import { useQuery } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import { CheckOtp } from "services/Auth";
import { getProfile } from "src/services/user";
import { setCookie } from "src/utils/cookie";

function CheckOtpForm({ code, setCode, setStep, mobile }) {
  const navigate = useNavigate();

  const { refetch } = useQuery({
    queryKey: ["profile"],
    queryFn: getProfile,
  });

  const submitHandler = async (event) => {
    event.preventDefault();
    console.log({ code, mobile });

    if (code.length !== 5) return;

    const { response, error } = await CheckOtp(mobile, code);
    if (response) {
      setCookie(response.data);
      navigate("/");
      refetch();
    }
    if (error) console.log(error.response.data.message);
  };

  return (
    <form
      onSubmit={submitHandler}
      className="max-w-lg m-auto flex flex-col mt-24 border border-gray-300 rounded-md p-8"
    >
      <p className="text-xl font-normal mb-5">تائید کد اس‌ام‌اس شده</p>
      <span className="text-gray-600 text-sm mb-5">
        کد پیامک‌‌‌ شده به شماره «{mobile}» را وارد نمایید
      </span>
      <label htmlFor="input"> کد تائید را وارد کنید</label>
      <input
        type="text"
        id="input"
        placeholder="کد تائید"
        value={code}
        onChange={(e) => setCode(e.target.value)}
        className="p-1.5 border border-gray-300 rounded-md mt-2.5 mb-5"
      />
      <button
        type="submit"
        className="w-25 px-2.5 py-1.5 border-none bg-[#a62626] text-white rounded-md cursor-pointer text-sm"
      >
        ورود
      </button>
      <button
        onClick={() => setStep(1)}
        className="bg-white text-[#a62626] border border-[#a62626] w-37.5 mt-8 rounded-md p-1.5 text-sm"
      >
        تغییر شماره موبایل
      </button>
    </form>
  );
}

export default CheckOtpForm;
