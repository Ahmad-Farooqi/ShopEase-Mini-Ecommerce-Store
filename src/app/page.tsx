import Navbar from "./components/Navbar";
import AppHero from "./components/hero";
import AppService from "./components/services";
import AllCategories from "./components/categories";
import AllProducts from "./components/products";
import AppFooter from "./components/footer";

export const dynamic = "force-dynamic";

function Page() {
  return (
    <div>
      <Navbar></Navbar>
      <AppHero></AppHero>
      <AppService></AppService>
      <AllCategories></AllCategories>
      <AllProducts></AllProducts>
      <AppFooter></AppFooter>
    </div>
  );
}
export default Page;
