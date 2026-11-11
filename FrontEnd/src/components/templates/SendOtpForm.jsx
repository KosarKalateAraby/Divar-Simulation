/* eslint-disable react/prop-types */
import { SendOtp } from "services/Auth";

function SendOtpForm({ setStep, mobile, setMobile }) {
  const submitHandler = async (event) => {
    event.preventDefault();

    if (mobile.length !== 11) return;

    const { response, error } = await SendOtp(mobile);

    if (response) setStep(2);
    if (error) console.log(error.response.data.message);
    console.log({ response, error });
  };
  return (
    <form
      onSubmit={submitHandler}
      className="max-w-lg m-auto flex flex-col mt-24 border border-gray-300 rounded-md p-8"
    >
      <p className="text-xl font-normal mb-5">ورود به حساب کاربری</p>
      <span className="text-gray-600 text-sm mb-5">
        برای استفاده از امکانات دیوار، لطفا شماره موبایل خود را وارد کنید. کد
        تایید به این شماره پیامک خواهد شد.
      </span>
      <label htmlFor="input">شماره موبایل خود را وارد کنید</label>
      <input
        type="text"
        id="input"
        placeholder="شماره موبایل"
        value={mobile}
        onChange={(e) => setMobile(e.target.value)}
        className="p-1.5 border border-gray-300 rounded-md mt-2.5 mb-5"
      />
      <button
        type="submit"
        className="w-25 px-2.5 py-1.5 border-none bg-[#a62626] text-white rounded-md cursor-pointer text-sm"
      >
        ارسال کد تایید
      </button>
    </form>
  );
}

export default SendOtpForm;
