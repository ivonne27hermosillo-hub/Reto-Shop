import './Footer.css';
import Boton from '../../atoms/Boton/Boton';
import { memo } from 'react';

function Footer (){
    return(
        <footer className='footer'>
            <h3 className='footer-titulo'> RETO-SHOP</h3>
            <p className='footer.info'> El e-commerce del curso de REACT Inadaptados 2026</p>
            <div className='footer-redes'>
                <Boton>
                    texto = "X"
                    variante = 'secondary'
                    tamano = 'pequeno'
                    onClick={()=> alert ("Redes Sociales-Proximamente")}
                </Boton>
                <Boton>
                    texto = "GitHub"
                    variante = 'secondary'
                    tamano = 'pequeno'
                    onClick={()=> alert ("Redes Sociales-Proximamente")}
                </Boton>
                <Boton>
                    texto = "Instagram"
                    variante = 'secondary'
                    tamano = 'pequeno'
                    onClick={()=> alert ("Redes Sociales-Proximamente")}
                </Boton>
            </div>
            <p className='footer-creditos'> 2026 Inadaptados Academy - Hecho con REACT - Atomic Design</p>
        </footer>
    )
}

export default memo (Footer); 