import {render, screen} from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import { describe, vi, expect, test } from 'vitest';
import { CartProvider } from '../context/CartContext';
import { ProductosProvider } from '../context/ProductosContext';
import CatalogoProductos from '../components/organisms/CatalagoProductos/CatalagoProductos';
import { obtenerProductos } from '../services/productService'; 

vi.mock('../services/productService'); 

describe ('Catalago con service mock', () =>{
    test('Muestra los productos que el service devuelve', async () => {
        obtenerProductos.mockResolvedValue([
            {
                id:1,
                nombre: "Audifonos",
                precio: 500,
                stock: 3,
                descripcion: "Buenos Audifonos",
                imagen: 'audifonos.jpg'
            },
            {
                id:2,
                nombre: "Libreta",
                precio: 250,
                stock: 3,
                descripcion: "Libreta de bolsillo",
                imagen: 'libreta.jpg'
            },
        ]); 
        render (
            <MemoryRouter>
                <CartProvider>
                    <ProductosProvider>
                        <CatalogoProductos/>
                    </ProductosProvider>
                </CartProvider>
            </MemoryRouter>
        );

        expect(await screen.findByText('Audifonos')).toBeInTheDocument();
        expect(await screen.findByText('Libreta')).toBeInTheDocument();
    } )
})