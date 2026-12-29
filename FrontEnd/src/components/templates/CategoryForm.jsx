import { useState } from "react";

function CategoryForm() {
  const [form, setForm] = useState({ name: "", slug: "", icon: "" });

  const changeHandler = (event) => {
    setForm({ ...form, [event.target.name]: event.target.value });
    console.log(form);
  };

  const submitHandler = (event) => {
    event.preventDefault();
  };
  return (
    <form onChange={changeHandler} onSubmit={submitHandler}>
      <h3 className="mb-8 border-b-3 border-[#a62626] w-fit pb-1.5">
        ایجاد دسته‌بندی جدید
      </h3>
      {/* <p className="bg-[#a62626] mb-5 text-white p-1.5 text-center rounded-sm"></p> */}
      <label htmlFor="name" className="block text-sm mb-2.5">
        نام دسته‌بندی
      </label>
      <input
        type="text"
        name="name"
        id="name"
        className="block w-75 p-1.5 border border-gray-200 rounded-sm mb-8"
      />
      <label htmlFor="slug" className="block text-sm mb-2.5">
        اسلاگ
      </label>
      <input
        type="text"
        name="slug"
        id="slug"
        className="block w-75 p-1.5 border border-gray-200 rounded-sm mb-8"
      />
      <label htmlFor="icon" className="block text-sm mb-2.5">
        آیکون
      </label>
      <input
        type="text"
        name="icon"
        id="icon"
        className="block w-75 p-1.5 border border-gray-200 rounded-sm mb-8"
      />
      <button type="submit" className="bg-[#a62626] text-white border-none py-2.5 px-6 rounded-sm text-sm cursor-pointer">ایجاد</button>
    </form>
  );
}

export default CategoryForm;
