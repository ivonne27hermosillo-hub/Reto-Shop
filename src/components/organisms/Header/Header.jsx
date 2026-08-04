import './Header.css';
import { useCarrito } from '../../../hooks/useCarrito';
import Boton from '../../atoms/Boton/Boton';
import Contenedor from '../../atoms/Contenedor/Contenedor';
import ContadorCarrito from '../../atoms/ContadorCarrito/ContadorCarrito'
import PrecioTag from '../../atoms/PrecioTag/PrecioTag';

    function Header() {
        const {totalItems, totalPrecio, vaciarElCarrito} = useCarrito();

        return(
            <header className='header'>
                    <div>
                <h1 className='header-logo'>Reto-Shop</h1>
                <p className='header-subtitle'>Abrir consola con F12</p>
            
            <Contenedor titulo = "¿Por qué comprar con nosotros?">
                <ul>
                <li className='header-subtitle'> <strong>Envio express:</strong> Recibe tus productos en menos de 24 Horas</li>
                <li className='header-subtitle'> <strong>Compras segura:</strong> Tu dinero esta siempre protegido</li>
                <li className='header-subtitle'> <strong>Garantía:</strong> Si tu producto llega en mal estado, tienes 1 año de garantía</li>
                </ul>
            </Contenedor>
            </div>
            <div className='header-actions'>
                <PrecioTag precio = {totalPrecio}/>
                <ContadorCarrito cantidad ={totalItems}></ContadorCarrito>
                <Boton
                texto = "Ver Carrito 🛒"
                variante = 'primary'
                tamano = 'grande'
                onClick ={() => alert('Ver Carrito-Proximamente')}> 
                </Boton>
                <Boton
                texto = "Vaciar Carrito 🛒"
                variante = 'danger'
                tamano = 'grande'
                disabled = {totalItems === 0}
                onClick ={vaciarElCarrito}> 
                </Boton>
            </div>
        </header>
        );
    }

export default Header; 