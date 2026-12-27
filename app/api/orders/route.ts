import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

export async function POST(request: Request) {
  try {
    const supabase = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
    );

    const body = await request.json();
    const {
      name,
      phone,
      email,
      date,
      time,
      menuName,
      unit,
      quantity,
      totalPrice,
      note,
    } = body;

    // 1. Supabase の orders テーブルに保存
    const { error: dbError } = await supabase.from("orders").insert([
      {
        customer_name: name,
        phone,
        email: email || null,
        pickup_date: date,
        pickup_time: time,
        menu_name: menuName,
        quantity,
        total_price: totalPrice,
        note: note || null,
      },
    ]);

    if (dbError) {
      console.error("Supabase保存エラー:", dbError);
      return NextResponse.json(
        { error: "データの保存に失敗しました。" },
        { status: 500 }
      );
    }

    // 2. メール送信（必要な時だけ nodemailer を読み込む）
    const gmailUser = process.env.GMAIL_USER;
    const gmailPass = process.env.GMAIL_APP_PASSWORD;

    if (
      gmailUser &&
      gmailPass &&
      !gmailUser.includes("あなたのGmail") &&
      !gmailPass.includes("16桁")
    ) {
      const nodemailer = await import("nodemailer");
      const transporter = nodemailer.default.createTransport({
        service: "gmail",
        auth: {
          user: gmailUser,
          pass: gmailPass,
        },
      });

      const orderLine = body.isMultiMenu
        ? `${menuName}（合計 ${quantity}点）`
        : `${menuName} × ${quantity}${unit || "個"}`;

      const orderSummary = `
■ お名前：${name} 様
■ お電話番号：${phone}
■ 受取希望日時：${date} ${time}
■ ご注文内容：${orderLine}
■ お支払い予定金額：¥${totalPrice.toLocaleString()}（税込）
■ 備考：${note || "なし"}
      `.trim();

      await transporter.sendMail({
        from: `"注文予約システム" <${gmailUser}>`,
        to: gmailUser,
        subject: `【新規ご予約】${name}様（${date} ${time}）`,
        text: `ホームページから新しいご注文・ご予約が入りました。\n\n${orderSummary}`,
      });

      if (email) {
        await transporter.sendMail({
          from: `"当店ご予約受付" <${gmailUser}>`,
          to: email,
          subject: "【ご注文・ご予約受付完了】ありがとうございます",
          text: `${name} 様\n\nこの度はご注文・ご予約いただき誠にありがとうございます。\n以下の内容で承りました。\n\n${orderSummary}\n\n当日のお越しをお待ちしております。`,
        });
      }
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("送信処理エラー:", error);
    return NextResponse.json(
      { error: "送信中にエラーが発生しました。" },
      { status: 500 }
    );
  }
}
