import './App.css';
import NavbarPrincipal from './components/NavbarPrincipal';
import FooterPrincipal from './components/Footer';
import BannerPrincipal from './components/Banner';
import CategoriaMedio from './components/CategoriaMedio';
import FrutasSecas from './components/FrutasSecas';
function App() {
  return (
    <div className="">
      <NavbarPrincipal/>
      <div className="container">
        <BannerPrincipal/>
        <CategoriaMedio/>
        <FrutasSecas/>
      </div>
      <FooterPrincipal/>
    </div>
  );
}

export default App;
