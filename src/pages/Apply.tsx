import { useForm } from "react-hook-form";
import { api } from "@/lib/api";

type ApplyForm = {
  fullName: string;
  discordTag?: string;
  email?: string;
  message: string;
  department: "military" | "admin" | "other";
};

export default function Apply() {
  const { register, handleSubmit, reset } = useForm<ApplyForm>();

  const onSubmit = async (data: ApplyForm) => {
    try {
      await api("/applications", { method: "POST", body: JSON.stringify(data) });
      alert("تم الإرسال");
      reset();
    } catch (e:any) {
      alert("فشل الإرسال (تأكد من تسجيل الدخول)");
    }
  };

  return (
    <div className="max-w-xl mx-auto p-6">
      <h1 className="text-2xl font-semibold mb-4">نموذج التقديم</h1>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-3">
        <input {...register("fullName", { required: true })} className="w-full border p-2 rounded" placeholder="الاسم الكامل" />
        <input {...register("discordTag")} className="w-full border p-2 rounded" placeholder="ديسكورد (user#1234)" />
        <input {...register("email")} className="w-full border p-2 rounded" placeholder="الإيميل" />
        <select {...register("department")} className="w-full border p-2 rounded">
          <option value="military">عسكري</option>
          <option value="admin">إدارة</option>
          <option value="other">أخرى</option>
        </select>
        <textarea {...register("message", { required: true })} className="w-full border p-2 rounded" placeholder="لماذا يجب قبولك؟" rows={5} />
        <button className="w-full bg-black text-white p-2 rounded">إرسال</button>
      </form>
    </div>
  );
}
