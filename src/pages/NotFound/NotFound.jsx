import { Link } from "react-router";

function NotFound(){
    return(
        <div style={{textAlign: 'center'}}>
            <h1>404</h1>
            <p>PÁGINA NO ENCONTRADA</p>
            <h1>😴</h1>
            <Link to='/'> Volver al Incio</Link>
        </div>
    );
}
export default NotFound;