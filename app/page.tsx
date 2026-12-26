import Header from "@/components/Header";
import ConceptAndMenu from "@/components/ConceptAndMenu";
import ShopInfo from "@/components/ShopInfo";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div id="container">
      <Header />

      <div id="contents">
        <main>
          <ConceptAndMenu />
          <ShopInfo />
        </main>
      </div>

      <Footer />
    </div>
  );
}
