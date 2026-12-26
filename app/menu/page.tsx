import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { MENU_ITEMS } from "@/data/menus";

export const metadata = {
  title: "メニュー｜キッチンカー・お弁当屋さん",
  description: "当店のメニュー一覧です。",
};

export default function MenuPage() {
  return (
    <div id="container">
      <Header />

      <div id="contents">
        <main>
          <section className="padding1 mb0" id="menu">
            <h2 className="c">メニュー</h2>

            <div className="list1">
              {MENU_ITEMS.map((item) => (
               <div className="list inview up" key={item.id}>

                  <div className="image">
                    <img src={item.image} alt={item.name} />
                  </div>
                  <div className="text">
                    <h4>{item.name}</h4>
                    <p>{item.description}</p>
                    <p className="price">
                      ¥{item.price.toLocaleString()}
                      <span className="small">（税込）</span>
                    </p>
                  </div>
                  {item.badge && (
                    <span
                      className={`icon ${item.isAccent ? "accent" : ""}`}
                      style={{ whiteSpace: "pre-line" }}
                    >
                      {item.badge}
                    </span>
                  )}
                </div>
              ))}
            </div>
          </section>
        </main>
      </div>

      <Footer />
    </div>
  );
}
