export default function Header() {
  return (
    <>
      <header>
        <h1 className="logo">
          <a href="/">
            <img src="/images/logo.png" alt="あなたのサイト名" />
          </a>
        </h1>

        {/* メニュー */}
                <div id="menubar">
          <nav>
            <ul>
              <li>
                <a href="/#concept">コンセプト</a>
              </li>
              <li className="ddmenu_parent">
                <a href="/menu" className="ddmenu">
                  メニュー
                </a>
                <ul style={{ display: "none" }}>
                  <li>
                    <a href="/menu">メニュー一覧</a>
                  </li>
                  <li>
                    <a href="/#menu">おすすめメニュー</a>
                  </li>
                </ul>
              </li>
              <li>
                <a href="/#shop-data">営業情報</a>
              </li>
              <li>
                <a href="/#access">出店エリア・イベント情報</a>
              </li>
              <li className="btn accent">
                <a href="/contact">
                  <i className="fa-solid fa-bag-shopping"></i> ご注文・ご予約
                </a>
              </li>
            </ul>
          </nav>

          <div className="sh">
            小さな端末でのみ表示させたい情報があれば、ここに記入して下さい。
          </div>
        </div>

        {/* /#menubar */}
      </header>

      <div className="mainimg">
        <div className="image">
          <picture>
            <source media="(max-width: 800px)" srcSet="/images/mainimg1_s.jpg" />
            <img src="/images/mainimg1.jpg" alt="" />
          </picture>
          <img src="/images/mainimg-main.webp" alt="" className="mainimg-main" />
        </div>
        <div className="text">
          <img
            src="/images/mainimg-text.png"
            alt="今日のごはんで笑顔になれる！"
            className="text-message"
          />
          <p>
            できたて、あつあつのおいしさを、街のあちこちへ。心をこめた一皿で、ほっと笑顔になるひとときをお届けします。
          </p>
          <p className="btn accent">
            <a href="/contact">
              <i className="fa-solid fa-bag-shopping"></i> 今すぐ注文する
            </a>
          </p>
        </div>
      </div>
      {/* /.mainimg */}
    </>
  );
}
