"use client";

import { useState, useEffect } from "react";
import { MENU_ITEMS } from "@/data/menus";
import MenuSelector from "./MenuSelector";
import OrderSuccess from "./OrderSuccess";

const TIME_SLOTS = [
  { label: "11:00〜11:30", hour: 11, minute: 0 },
  { label: "11:30〜12:00", hour: 11, minute: 30 },
  { label: "12:00〜12:30", hour: 12, minute: 0 },
  { label: "12:30〜13:00", hour: 12, minute: 30 },
  { label: "13:00〜13:30", hour: 13, minute: 0 },
  { label: "13:30〜14:00", hour: 13, minute: 30 },
];

export default function OrderForm() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [quantities, setQuantities] = useState<Record<string, number>>({});
  const [note, setNote] = useState("");

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [todayStr, setTodayStr] = useState("");
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    const current = new Date();
    setNow(current);
    const yyyy = current.getFullYear();
    const mm = String(current.getMonth() + 1).padStart(2, "0");
    const dd = String(current.getDate()).padStart(2, "0");
    setTodayStr(`${yyyy}-${mm}-${dd}`);
  }, []);

  const updateQuantity = (id: string, delta: number) => {
    setQuantities((prev) => ({
      ...prev,
      [id]: Math.max(0, Math.min(50, (prev[id] || 0) + delta)),
    }));
  };

  const selectedItems = MENU_ITEMS.filter((item) => (quantities[item.id] || 0) > 0);
  const totalQuantity = selectedItems.reduce((sum, item) => sum + (quantities[item.id] || 0), 0);
  const totalPrice = selectedItems.reduce((sum, item) => sum + item.price * (quantities[item.id] || 0), 0);

  const isTimePassed = (hour: number, minute: number) => {
    if (!now || date !== todayStr) return false;
    const slotTime = new Date(now);
    slotTime.setHours(hour, minute, 0, 0);
    return now >= slotTime;
  };

  const handleDateChange = (newDate: string) => {
    setDate(newDate);
    if (newDate === todayStr && time && now) {
      const slot = TIME_SLOTS.find((s) => s.label === time);
      if (slot) {
        const slotTime = new Date(now);
        slotTime.setHours(slot.hour, slot.minute, 0, 0);
        if (now >= slotTime) setTime("");
      }
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage("");

    if (selectedItems.length === 0) {
      setErrorMessage("ご希望のメニューを1つ以上お選びください。");
      return;
    }

    setIsSubmitting(true);
    const menuName = selectedItems
      .map((item) => `${item.name} × ${quantities[item.id]}${item.unit || "個"}`)
      .join("、");

    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          phone,
          email,
          date,
          time,
          menuName,
          unit: "点",
          quantity: totalQuantity,
          totalPrice,
          note,
          isMultiMenu: true,
        }),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || "送信に失敗しました");
      }
      setIsSubmitted(true);
    } catch (err: unknown) {
      setErrorMessage(err instanceof Error ? err.message : "通信エラーが発生しました。");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSubmitted) {
    return (
      <OrderSuccess
        name={name}
        phone={phone}
        email={email}
        date={date}
        time={time}
        selectedItems={selectedItems}
        quantities={quantities}
        totalPrice={totalPrice}
        onReset={() => setIsSubmitted(false)}
      />
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="max-w-xl mx-auto my-8 p-6 sm:p-8 bg-white rounded-xl shadow-md space-y-5 text-left"
    >
      {errorMessage && (
        <div className="p-4 bg-red-50 border border-red-300 text-red-700 rounded-lg text-sm font-bold">
          {errorMessage}
        </div>
      )}

      <div>
        <label className="block font-bold mb-1 text-sm">
          お名前 <span className="text-red-500 text-xs">※必須</span>
        </label>
        <input
          type="text"
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="例：山田 太郎"
          className="w-full border border-gray-300 rounded-lg p-3 text-base"
        />
      </div>

      <div>
        <label className="block font-bold mb-1 text-sm">
          お電話番号 <span className="text-red-500 text-xs">※必須</span>
        </label>
        <input
          type="tel"
          required
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          placeholder="例：090-1234-5678"
          className="w-full border border-gray-300 rounded-lg p-3 text-base"
        />
      </div>

      <div>
        <label className="block font-bold mb-1 text-sm">
          メールアドレス（自動返信メール用・任意）
        </label>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="例：info@example.com"
          className="w-full border border-gray-300 rounded-lg p-3 text-base"
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block font-bold mb-1 text-sm">
            受取希望日 <span className="text-red-500 text-xs">※必須</span>
          </label>
          <input
            type="date"
            required
            min={todayStr}
            value={date}
            onChange={(e) => handleDateChange(e.target.value)}
            className="w-full border border-gray-300 rounded-lg p-3 text-base"
          />
        </div>
        <div>
          <label className="block font-bold mb-1 text-sm">
            受取希望時間 <span className="text-red-500 text-xs">※必須</span>
          </label>
          <select
            required
            value={time}
            onChange={(e) => setTime(e.target.value)}
            className="w-full border border-gray-300 rounded-lg p-3 text-base bg-white"
          >
            <option value="">選択してください</option>
            {TIME_SLOTS.map((slot) => {
              const passed = isTimePassed(slot.hour, slot.minute);
              return (
                <option key={slot.label} value={slot.label} disabled={passed}>
                  {slot.label}
                  {passed ? "（受付終了）" : ""}
                </option>
              );
            })}
          </select>
        </div>
      </div>

      {/* メニュー選択パーツ */}
      <MenuSelector
        quantities={quantities}
        onUpdateQuantity={updateQuantity}
        selectedItems={selectedItems}
        totalQuantity={totalQuantity}
        totalPrice={totalPrice}
      />

      <div>
        <label className="block font-bold mb-1 text-sm">
          備考・ご要望（任意）
        </label>
        <textarea
          rows={3}
          value={note}
          onChange={(e) => setNote(e.target.value)}
          placeholder="焼き鳥の味の希望（塩・タレ）やアレルギーなどがあればご記入ください"
          className="w-full border border-gray-300 rounded-lg p-3 text-base"
        />
      </div>

      <div className="pt-2 text-center">
        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full sm:w-auto px-10 py-4 bg-orange-600 text-white font-bold rounded-full shadow hover:bg-orange-700 transition cursor-pointer disabled:opacity-50"
        >
          {isSubmitting ? "送信中..." : "この内容で予約・注文する"}
        </button>
      </div>
    </form>
  );
}
