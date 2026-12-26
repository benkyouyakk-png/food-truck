export default function ShopInfo() {
  return (
    <>
      <section className="bg-parts bg1-primary-parts mt0">
        <div className="list2">
          <h2>
            選ばれる
            <br />
            3つの理由
          </h2>

          <div className="list inview">
            <div className="image accent">
              <i className="fas fa-utensils"></i>
            </div>
            <div className="text">
              <h4>おいしさへのこだわり</h4>
              <p>
                手づくりのやさしい味わい。素材のうまみを大切にしています。
              </p>
            </div>
          </div>

          <div className="list inview">
            <div className="image">
              <i className="fas fa-shopping-bag"></i>
            </div>
            <div className="text">
              <h4>手軽で便利</h4>
              <p>並べずに受け取れるテイクアウト。忙しい日にぴったり！</p>
            </div>
          </div>

          <div className="list inview">
            <div className="image accent">
              <i className="fas fa-seedling"></i>
            </div>
            <div className="text">
              <h4>新鮮な地元食材</h4>
              <p>
                地元農家さんの新鮮野菜を中心に、安心・安全な食材を使用。
              </p>
            </div>
          </div>
        </div>
        {/* /.list2 */}
      </section>

      <section className="bg-parts bg1-light-parts" id="shop-data">
        <div className="flex2">
          <div className="text inview">
            <h2>
              <span>営業情報</span>出来たてをお届けします！
            </h2>
            <dl>
              <dt>
                <i className="fa-regular fa-clock"></i> 営業時間
              </dt>
              <dd>
                <strong>11:00 – 20:00</strong>
                <br />
                <span className="small">（ラストオーダー 19:30）</span>
              </dd>
              <dt>
                <i className="fa-solid fa-calendar-days"></i> 営業日
              </dt>
              <dd>
                <strong>火・水・木・土・日</strong>
                <br />
                <span className="small">※月曜日・金曜日はお休み</span>
              </dd>
              <dt>
                <i className="fa-solid fa-location-dot"></i> 店舗形態
              </dt>
              <dd>キッチンカー（テイクアウト専門）</dd>
            </dl>
          </div>

          <div className="image inview">
            <img src="/images/shop-data.jpg" alt="" />
          </div>
        </div>
        {/* /.flex2 */}
      </section>

      <section id="access">
        <div className="flex2 reverse">
          <div className="text inview">
            <h2 className="line">出店エリア・イベント情報</h2>
            <p>
              イベントやオフィス街、地域のマルシェなどに出店中！最新の出店情報はSNSでお知らせします。
            </p>
            <ul className="sns">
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
            <p className="small">
              <strong>
                主な出店エリア
                <br />
                渋谷・原宿エリア｜恵比寿・代官山エリア｜世田谷・三軒茶屋エリア
                <br />
                その他エリアもご相談ください！
              </strong>
            </p>
          </div>

          <div className="image inview">
            <iframe
              src="https://google.com"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
            ></iframe>
          </div>
        </div>
        {/* /.flex2 */}
      </section>

      <section>
        <h2>お知らせ</h2>

        <dl className="news">
          <dt>
            2026/06/02<span>その他</span>
          </dt>
          <dd>
            キッチンカー（フードトラック）・お弁当屋さん・パン屋さん向け
            ランディングページ 無料ホームページテンプレート tp_food11 公開。
          </dd>
          <dt>
            2000/00/00<span className="accent-color">重要</span>
          </dt>
          <dd>サンプルテキスト。サンプルテキスト。サンプルテキスト。</dd>
          <dt>
            2000/00/00<span>サービス</span>
          </dt>
          <dd>サンプルテキスト。サンプルテキスト。サンプルテキスト。</dd>
          <dt>
            2000/00/00<span>その他</span>
          </dt>
          <dd>サンプルテキスト。サンプルテキスト。サンプルテキスト。</dd>
          <dt>
            2000/00/00<span>その他</span>
          </dt>
          <dd>
            サンプルテキスト。サンプルテキスト。サンプルテキスト。サンプルテキスト。サンプルテキスト。サンプルテキスト。サンプルテキスト。サンプルテキスト。サンプルテキスト。サンプルテキスト。サンプルテキスト。サンプルテキスト。
          </dd>
        </dl>
      </section>

      <section id="contact" className="mb0">
        <div className="text">
          <h2>ご注文・ご予約はこちら！</h2>
          <p>
            事前注文でスムーズにお受け取りいただけます。事前注文でスムーズにお受け取りいただけます。
          </p>
        </div>

        <p className="btn">
          <a href="/contact">ご注文・ご予約</a>
        </p>
      </section>
    </>
  );
}
