export default function Footer() {
  return (
    <>
      <footer>
        <div>
          <p className="logo">
            <img src="/images/logo.png" alt="あなたのサイト名" />
          </p>
        </div>

        <div>
          <ul>
            <li>
              <a href="/#concept">コンセプト</a>
            </li>
            <li>
              <a href="#menu">メニュー</a>
            </li>
            <li>
              <a href="/#shop-data">営業情報</a>
            </li>
            <li>
              <a href="/#access">出店エリア・イベント情報</a>
            </li>
          </ul>
        </div>

        <small>Copyright&copy; あなたのサイト名 All Rights Reserved.</small>
      </footer>

      {/* 以下の行はテンプレートの著作。削除しないで下さい。 */}
      <span className="pr">
        <a
          href="https://template-party.com"
          target="_blank"
          rel="noopener nofollow"
        >
          《Web Design:Template-Party》
        </a>
      </span>

      {/* メニューオーバーレイ（メニュー外クリックで閉じる用） */}
      <div id="menubar-overlay"></div>

      {/* ページの上部へ戻るボタン */}
      <div className="pagetop" style={{ display: "none" }} suppressHydrationWarning>

      <a href="#"><i className="fas fa-angle-double-up"></i></a>
      </div>



      {/* 開閉ボタン（ハンバーガーアイコン） */}
      <div id="menubar_hdr">
        <span></span>
        <span></span>
        <span></span>
      </div>
    </>
  );
}
