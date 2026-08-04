 const productos = [{
    id : 1,
    nombre: "Funda de Telefono",
    precio: 200,
    stock: 0,
    imagen: "https://lacasadelascarcasas.com.mx/11671-large_default/funda-movil-don-t-touch-my-phone.jpg",
    descripcion: "Funda de telefono negra dont touch my phone"
  },
  {
    id : 2,
    nombre: "AirPods",
    precio: 3000,
    stock: 3,
    imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQviVW6dtm4E-yl36-qLAgO7PZlNfw9YPkUDV__aLRDAIJt2ya7Qnhhl2U&s=10",
    descripcion: "AirPods marca Apple"
  },
   {
    id : 3,
    nombre: "Kindle",
    precio: 2900,
    stock: 8,
    imagen: "https://m.media-amazon.com/images/G/33/kindle/journeys/4xkp12FEw34cS7B0x2SFE1ONxADEpFyI9Nubax7UyjQs3D/ZWIwMmY3M2Qt._CB544936949_.jpg",
    descripcion: "Kindle de Amazon en color negro y verde"
  },
  {
    id : 4,
    nombre: "Lampara de Lectura",
    precio: 700,
    stock: 13,
    imagen: "https://m.media-amazon.com/images/I/61vnGSz0t5L.jpg",
    descripcion: "Lampara de escritorio giratoria color negro"
  },
  {
    id : 5,
    nombre: "Switch 2",
    precio: 3000,
    stock: 1,
    imagen: "https://www.liverpool.com.mx/tienda/pdp/consola-nintendo-switch-2-de-256-gb-edicion-estandar/1177646322",
    descripcion: "Consola Swicth 2 con 2 juegos de regalo"
  }
];

const conReintentos = async (fn, intentos=3) => {
    for (let i = 1; i<= intentos; i++){
      try {
        return await fn();
      }catch (error){
        if(i === intentos) throw error;
        await new Promise((r) => setTimeout(r, 500 * i));
      }
    }
};

const pedirProductos = () => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const huboError = Math.random() < 0.2;
            if (huboError) {
                reject(new Error("Error de conexion"));
            } else {
                resolve(productos);
            }
        }, 1000);
    });
};

export const obtenerProductos = () => conReintentos(pedirProductos, 3);

export const obtenerProductosporId = (id) => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
          const productFound = productos.find((producto) => producto.id === Number(id));
          if (productFound){
            resolve(productFound);
          } else {
            reject(new Error("No exisite un producto con el id: ", id));
          }
        }, 1000);
    });
};
