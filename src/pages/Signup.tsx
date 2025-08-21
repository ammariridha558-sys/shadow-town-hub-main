import { useForm } from "react-hook-form";
import { api, setToken } from "@/lib/api";
import { useNavigate } from "react-router-dom";

type FormData = { name?: string; email: string; password: string; roleIntent?: "USER"|"MILITARY"|"ADMIN"; };

export default function Signup() {
  const { register, handleSubmit, formState: { isSubmitting } } = useForm<FormData>();
  const nav = useNavigate();
  const onSubmit = async (data: FormData) => {
    try {
      const res = await api("/auth/signup", { method: "POST", body: JSON.stringify(data) });
      setToken(res.token);
      alert("تم إنشاء الحساب");
      nav("/dashboard");
    } catch (e:any) {
      alert("فشل إنشاء الحساب أو الإيميل مستخدم");
    }
  };
  return (
    <div className="max-w-md mx-auto p-6 space-y-4">
      <h1 className="text-2xl font-bold text-center">إنشاء حساب</h1>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-3">
        <input {...register("name")} placeholder="الاسم" className="w-full border p-2 rounded" />
        <input {...register("email", { required: true })} placeholder="الإيميل" className="w-full border p-2 rounded" />
        <input {...register("password", { required: true })} type="password" placeholder="كلمة المرور" className="w-full border p-2 rounded" />
        <label className="block text-sm">هل أنت عسكري أم إدارة؟</label>
        <select {...register("roleIntent")} className="w-full border p-2 rounded">
          <option value="USER">مستخدم عادي</option>
          <option value="MILITARY">عسكري</option>
          <option value="ADMIN">إدارة</option>
        </select>
        <button disabled={isSubmitting} className="w-full bg-black text-white p-2 rounded">{isSubmitting? "جارٍ الإنشاء..." : "إنشاء حساب"}</button>
      </form>
    </div>
  );
}
