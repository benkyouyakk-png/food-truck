"use client";

import { useState, useEffect } from "react";
import { createClient } from "@supabase/supabase-js";

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

type Order = {
  id: string;
  created_at: string;
  customer_name: string;
  phone: string;
  email: string | null;
  pickup_date: string;
  pickup_time: string;
  menu_name: string;
  quantity: number;
  total_price: number;
  note: string | null;
  status: string;
};

export default function AdminPage() {
  const [passwordInput, setPasswordInput] = useState("");
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(false);

  const fetchOrders = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from("orders")
      .select("*")
      .order("pickup_date", { ascending: true })
      .order("pickup_time", { ascending: true });

    if (!error && data) {
      setOrders(data);
    }
    setLoading(false);
  };

  useEffect(() => {
    if (isAuthenticated) {
      fetchOrders();
    }
  }, [isAuthenticated]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (passwordInput === process.env.NEXT_PUBLIC_ADMIN_PASSWORD) {
      setIsAuthenticated(true);
    } else {
      alert("パスワードが違います");
    }
  };

  const handleStatusChange = async (id: string, newStatus: string) => {
    const res = await fetch(`/api/orders/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status: newStatus }),
    });
    if (res.ok) {
      setOrders((prev) =>
        prev.map((o) => (o.id === id ? { ...o, status: newStatus } : o))
      );
    }
  };

  const handleDelete = async (id: string, name: string) => {
    if (!confirm(`${name} 様のご注文を削除しますか？`)) return;
    const res = await fetch(`/api/orders/${id}`, { method: "DELETE" });
    if (res.ok) {
      setOrders((prev) => prev.filter((o) => o.id !== id));
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
        <form
          onSubmit={handleLogin}
          className="bg-white p-8 rounded-xl shadow-md max-w-sm w-full space-y-4"
        >
          <h1 className="text-xl font-bold text-center text-gray-800">
            店舗管理画面ログイン
          </h1>
          <input
            type="password"
            value={passwordInput}
            onChange={(e) => setPasswordInput(e.target.value)}
            placeholder="管理パスワードを入力"
            className="w-full border border-gray-300 rounded-lg p-3"
            required
          />
          <button
            type="submit"
            className="w-full py-3 bg-orange-600 text-white font-bold rounded-lg hover:bg-orange-700 cursor-pointer"
          >
            ログイン
          </button>
        </form>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-4 sm:p-8">
      <div className="max-w-5xl mx-auto">
        <div className="flex flex-wrap justify-between items-center gap-4 mb-6">
          <h1 className="text-2xl font-bold text-gray-800">
            ご注文・ご予約管理一覧
          </h1>
          <div className="flex gap-3">
            <button
              onClick={fetchOrders}
              className="px-4 py-2 bg-white border border-gray-300 rounded-lg text-sm font-bold hover:bg-gray-100 cursor-pointer"
            >
              最新の状態に更新
            </button>
            <a
              href="/"
              className="px-4 py-2 bg-gray-800 text-white rounded-lg text-sm font-bold hover:opacity-80"
            >
              トップページへ
            </a>
          </div>
        </div>

        {loading ? (
          <p className="text-center py-10 text-gray-500">読み込み中...</p>
        ) : orders.length === 0 ? (
          <div className="bg-white p-10 rounded-xl shadow-sm text-center text-gray-500">
            現在、ご予約データはありません。
          </div>
        ) : (
          <div className="space-y-4">
            {orders.map((order) => (
              <div
                key={order.id}
                className={`bg-white p-5 rounded-xl shadow-sm border-l-4 flex flex-col sm:flex-row justify-between gap-4 ${
                  order.status === "お渡し済"
                    ? "border-gray-300 opacity-60"
                    : order.status === "キャンセル"
                    ? "border-red-400 opacity-60"
                    : "border-orange-500"
                }`}
              >
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-bold text-lg text-orange-700">
                      {order.pickup_date} {order.pickup_time}
                    </span>
                    <span className="font-bold text-gray-800 text-lg">
                      {order.customer_name} 様
                    </span>
                    <span className="text-sm text-gray-500">
                      （TEL: {order.phone}）
                    </span>
                  </div>

                  <p className="text-gray-800 font-medium pt-1">
                    {order.menu_name}
                  </p>
                  <p className="text-sm font-bold text-gray-700">
                    合計金額：¥{order.total_price.toLocaleString()}（税込）
                  </p>
                  {order.note && (
                    <p className="text-xs bg-yellow-50 text-yellow-800 p-2 rounded mt-1">
                      備考：{order.note}
                    </p>
                  )}
                </div>

                <div className="flex sm:flex-col justify-between items-end gap-2 shrink-0">
                  <select
                    value={order.status}
                    onChange={(e) =>
                      handleStatusChange(order.id, e.target.value)
                    }
                    className="border border-gray-300 rounded-lg px-3 py-2 text-sm font-bold bg-white"
                  >
                    <option value="受付中">受付中</option>
                    <option value="準備完了">準備完了</option>
                    <option value="お渡し済">お渡し済</option>
                    <option value="キャンセル">キャンセル</option>
                  </select>

                  <button
                    onClick={() => handleDelete(order.id, order.customer_name)}
                    className="text-xs text-red-500 hover:underline cursor-pointer"
                  >
                    削除する
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
