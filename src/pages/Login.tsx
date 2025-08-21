import { useForm } from "react-hook-form";
import { api, setToken } from "@/lib/api";
import { useNavigate } from "react-router-dom";

type FormData = { email: string; password: string; };

export default function Login() {
  const { register, handleSubmit, formState: { isSubmitting } } = useForm<FormData>();
  const nav = useNavigate();
  const onSubmit = async (data: FormData) => {
    try {
      const res = await api("/auth/login", { method: "POST", body: JSON.stringify(data) });
      setToken(res.token);
      alert("تم تسجيل الدخول بنجاح");
      nav("/dashboard");
    } catch (e:any) {
      alert("بيانات الدخول غير صحيحة");
    }
  };
  return (
    <div className="max-w-md mx-auto p-6 space-y-4">
      <h1 className="text-2xl font-bold text-center">تسجيل الدخول</h1>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-3">
        <input {...register("email", { required: true })} placeholder="الإيميل" className="w-full border p-2 rounded" />
        <input {...register("password", { required: true })} type="password" placeholder="كلمة المرور" className="w-full border p-2 rounded" />
        <button disabled={isSubmitting} className="w-full bg-black text-white p-2 rounded">{isSubmitting? "جارٍ الدخول..." : "دخول"}</button>
      </form>
    </div>
  );
}
