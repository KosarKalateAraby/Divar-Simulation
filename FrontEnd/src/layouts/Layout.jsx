import Footer from "layouts/Footer";
import Header from "layouts/Header";

function Layout({children}) {
  return (
    <>
      <Header />
      <div className="min-h-screen p-3">{children}</div>
      <Footer/>
    </>
  );
}

export default Layout;
