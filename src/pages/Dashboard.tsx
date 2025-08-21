import useSWR from "swr";
import { api } from "@/lib/api";
import { LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid, ResponsiveContainer } from "recharts";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getToken } from "@/lib/api";

const fetcher = (url: string) => api(url.replace("/api",""));

export default function Dashboard() {
  const nav = useNavigate();
  const [authed, setAuthed] = useState(false);
  useEffect(()=>{ setAuthed(!!getToken()); if(!getToken()) nav("/login"); },[nav]);

  const { data } = useSWR("/api/dashboard", fetcher);
  if (!authed) return null;

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-2xl font-semibold">لوحة التحكم</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="border rounded p-4">
          <div className="text-sm text-gray-500">التقديمات</div>
          <div className="text-3xl font-bold">{data?.counts?.submissions ?? 0}</div>
        </div>
        <div className="border rounded p-4">
          <div className="text-sm text-gray-500">المدفوعات</div>
          <div className="text-3xl font-bold">{data?.counts?.payments ?? 0}</div>
        </div>
        <div className="border rounded p-4">
          <div className="text-sm text-gray-500">الإيراد</div>
          <div className="text-3xl font-bold">${(data?.revenue ?? 0) / 100}</div>
        </div>
      </div>

      <div className="border rounded p-4 h-80">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data?.timeseries ?? []}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="day" />
            <YAxis />
            <Tooltip />
            <Line type="monotone" dataKey="submissions" />
            <Line type="monotone" dataKey="payments" />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
