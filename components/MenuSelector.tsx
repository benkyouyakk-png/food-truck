"use client";

import { MENU_ITEMS, MenuItem } from "@/data/menus";

type Props = {
  quantities: Record<string, number>;
  onUpdateQuantity: (id: string, delta: number) => void;
  selectedItems: MenuItem[];
  totalQuantity: number;
  totalPrice: number;
};

export default function MenuSelector({
  quantities,
  onUpdateQuantity,
  selectedItems,
  totalQuantity,
  totalPrice,
}: Props) {
  return (
    <div className="space-y-4">
      <div>
        <label className="block font-bold mb-2 text-sm">
          ご希望メニュー・数量（複数選択可）{" "}
          <span className="text-red-500 text-xs">※1点以上必須</span>
        </label>

        <div className="border border-gray-200 rounded-xl divide-y divide-gray-200 overflow-hidden">
          {MENU_ITEMS.map((item) => {
            const qty = quantities[item.id] || 0;
            const itemUnit = item.unit || "個";
            return (
              <div
                key={item.id}
                className={`p-3 sm:p-4 flex items-center justify-between gap-3 transition ${
                  qty > 0 ? "bg-orange-50/60" : "bg-white"
                }`}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-12 h-12 rounded-lg object-cover shrink-0 border border-gray-100"
                  />
                  <div className="min-w-0">
                    <p className="font-bold text-sm sm:text-base text-gray-800 truncate">
                      {item.name}
                    </p>
                    <p className="text-xs sm:text-sm text-gray-600">
                      ¥{item.price.toLocaleString()}
                      <span className="text-xs">（税込・1{itemUnit}）</span>
                    </p>
                  </div>
                </div>

                {/* ＋ / − 数量ボタン */}
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => onUpdateQuantity(item.id, -1)}
                    disabled={qty === 0}
                    className="w-8 h-8 rounded-full border border-gray-300 bg-white font-bold text-gray-700 flex items-center justify-center hover:bg-gray-100 disabled:opacity-30 cursor-pointer"
                  >
                    −
                  </button>
                  <span className="w-10 text-center font-bold text-sm">
                    {qty}
                    {itemUnit}
                  </span>
                  <button
                    type="button"
                    onClick={() => onUpdateQuantity(item.id, 1)}
                    className="w-8 h-8 rounded-full bg-orange-600 text-white font-bold flex items-center justify-center hover:bg-orange-700 cursor-pointer"
                  >
                    ＋
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* 選択内容と合計金額 */}
      <div className="bg-orange-50 p-4 rounded-lg border border-orange-200 space-y-2">
        {selectedItems.length > 0 ? (
          <div className="text-xs sm:text-sm text-gray-700 space-y-1 border-b border-orange-200 pb-2">
            {selectedItems.map((item) => (
              <div key={item.id} className="flex justify-between">
                <span>
                  {item.name} × {quantities[item.id]}
                  {item.unit || "個"}
                </span>
                <span>
                  ¥{(item.price * quantities[item.id]).toLocaleString()}
                </span>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-xs text-gray-500">
            上のメニューの「＋」ボタンで数量をお選びください
          </p>
        )}

        <div className="flex justify-between items-center pt-1">
          <span className="font-bold text-sm text-gray-700">
            お支払い予定金額（合計 {totalQuantity}点）
          </span>
          <span className="text-xl font-bold text-orange-700">
            ¥{totalPrice.toLocaleString()}
            <span className="text-xs font-normal ml-1">（税込）</span>
          </span>
        </div>
      </div>
    </div>
  );
}
