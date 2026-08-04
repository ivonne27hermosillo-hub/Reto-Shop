import { useState } from "react";
import './Contador.css'; 
import Boton from "../Boton/Boton";

function Contador() {
    const [cantidad, setCantidad] = useState(0);
    
    const incrementar = () =>{
        setCantidad(cantidad + 1);
    };
    const decrementar = () =>{
        setCantidad(cantidad - 1);
    }; 
    const reset = () =>{
        setCantidad(0);
    };
    return (
        <div className="contador">
            <h3> Practica UseState </h3>
            <div className="contador-valor">{cantidad}</div>
            <div className="contador-botones">
                <Boton
                    texto="Sumar"
                    variante="secondary"
                    onClick={incrementar}>
                </Boton>
                <Boton
                    texto="Restar"
                    variante="primary"
                    onClick={decrementar}>
                </Boton>
                <Boton
                    texto="Vaciar"
                    variante="primary"
                    onClick={reset}>
                </Boton>
            </div>
        </div>
    ); 
}

export default Contador; 
