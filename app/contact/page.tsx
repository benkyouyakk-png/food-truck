import Header from "@/components/Header";
import Footer from "@/components/Footer";
import OrderForm from "@/components/OrderForm";

export const metadata = {
  title: "ご注文・ご予約｜キッチンカー・お弁当屋さん",
  description: "事前注文・お取り置きのご連絡先・予約フォームです。",
};

export default function ContactPage() {
  return (
    <div id="container">
      {/* 共通のヘッダー */}
      <Header />

      <div id="contents">
        <main>
          <section>
            <h2 className="c">ご注文・ご予約</h2>
            <p className="c">
              事前注文・お取り置きも承っております。
              <br />
              下記フォーム、またはお電話・SNSよりお気軽にお問い合わせください。
            </p>

            {/* 注文・予約フォーム */}
            <OrderForm />

            <ul className="sns c">
              <li>
                <a href="#">
                  <i className="fa-brands fa-x-twitter"></i>
                </a>
              </li>
              <li>
                <a href="#">
                  <i className="fab fa-line"></i>
                </a>
              </li>
              <li>
                <a href="#">
                  <i className="fab fa-youtube"></i>
                </a>
              </li>
              <li>
                <a href="#">
                  <i className="fab fa-instagram"></i>
                </a>
              </li>
            </ul>
            <p className="c large">
              <i className="fa-solid fa-phone"></i> 000-0000-0000
            </p>
          </section>
        </main>
      </div>
      {/* /#contents */}

      {/* 共通のフッター */}
      <Footer />
    </div>
  );
}
