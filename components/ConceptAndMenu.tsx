import { MENU_ITEMS } from "@/data/menus";

export default function ConceptAndMenu() {
  // showOnTop が true のメニューだけをトップページに表示
  const topMenus = MENU_ITEMS.filter((item) => item.showOnTop);

  return (
    <div id="concept">
      <section className="mt0">
        <div className="flex1 reverse">
          <div className="text inview">
            <h2 className="line">コンセプト</h2>
            <p>
              <strong>からだにやさしく、ちゃんとおいしい。</strong>
            </p>
            <p>
              地元の新鮮な食材を使い、添加物はできるだけ使わずに、ひとつひとつ手づくりしています。
              <br />
              忙しい毎日の中でも、ほっと一息つけるようなごはんをお届けしたい。
              <br />
              それが、キッチンさんぷるの想いです。
            </p>
            <span className="kazari">
              <img src="/images/kazari1.png" alt="" />
            </span>
          </div>

          <div className="image inview">
            <img src="/images/concept.jpg" alt="" className="mask1" />
            <span className="icon">CONCEPT</span>
          </div>
        </div>
        {/* /.flex1 */}
      </section>

      <section className="padding1 mb0" id="menu">
        <h2 className="c">人気メニュー</h2>

        <div className="list1">
          {topMenus.map((item) => (
            <div className="list inview" key={item.id}>
              <div className="image">
                <img src={item.image} alt={item.name} />
              </div>
              <div className="text">
                <h4>{item.name}</h4>
                <p>{item.description}</p>
                <p className="price">
                  ¥{item.price.toLocaleString()}
                  <span className="small">
                    （税込{item.unit === "本" ? "・1本" : ""}）
                  </span>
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
        {/* /.list1 */}

        <p className="btn c">
          <a href="/menu">全メニューをみる</a>
        </p>
      </section>
    </div>
  );
}
