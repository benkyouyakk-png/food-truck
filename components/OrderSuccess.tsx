"use client";

import { MenuItem } from "@/data/menus";

type Props = {
  name: string;
  phone: string;
  email: string;
  date: string;
  time: string;
  selectedItems: MenuItem[];
  quantities: Record<string, number>;
  totalPrice: number;
  onReset: () => void;
};

export default function OrderSuccess({
  name,
  phone,
  email,
  date,
  time,
  selectedItems,
  quantities,
  totalPrice,
  onReset,
}: Props) {
  return (
    <div className="max-w-xl mx-auto my-8 p-8 bg-white rounded-xl shadow-md text-center">
      <h3 className="text-xl font-bold mb-4 text-green-700">
        ご注文・ご予約を受け付けました
      </h3>
      <p className="mb-6 text-gray-700 leading-relaxed">
        {name} 様、ありがとうございます。
        <br />
        {email
          ? "ご入力いただいたメールアドレスへ確認メールをお送りしました。"
          : "内容を確認のうえ、折り返しご連絡いたします。"}
      </p>

      <div className="bg-gray-50 p-4 rounded-lg text-left text-sm text-gray-600 mb-6 space-y-2">
        <p>・受取希望日時：{date} {time}</p>
        <div>
          <p className="font-bold text-gray-700 mb-1">・ご注文内容：</p>
          <ul className="pl-4 list-disc space-y-1">
            {selectedItems.map((item) => (
              <li key={item.id}>
                {item.name} × {quantities[item.id]}
                {item.unit || "個"}（¥
                {(item.price * quantities[item.id]).toLocaleString()}）
              </li>
            ))}
          </ul>
        </div>
        <p className="font-bold text-gray-800 pt-1 border-t border-gray-200">
          ・お支払い予定金額：¥{totalPrice.toLocaleString()}（税込）
        </p>
        <p>・お電話番号：{phone}</p>
      </div>

      <button
        type="button"
        onClick={onReset}
        className="px-6 py-2 bg-gray-800 text-white rounded-full text-sm hover:opacity-80 cursor-pointer"
      >
        入力画面に戻る
      </button>
    </div>
  );
}
