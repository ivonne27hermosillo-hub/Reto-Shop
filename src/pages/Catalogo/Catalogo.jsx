import FormularioProducto from "../../components/organisms/FormularioProducto/FormularioProducto";
import CatalagoProductos from "../../components/organisms/CatalagoProductos/CatalagoProductos";

function Catalogo() {
    return (
        <div className="pagina-catalogo">
            <h1>Nuestro Catalogo</h1>
            <FormularioProducto/>
            <CatalagoProductos/>
        </div>
    );
}
export default Catalogo; 