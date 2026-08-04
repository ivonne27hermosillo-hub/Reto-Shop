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
    imagen: "https://www.cnet.com/a/img/resize/113107ec5b367743a108823d379d1ff59abf33ef/hub/2016/09/13/1d528046-b515-48e5-a170-b9895ec09e89/apple-airpods-2016-014.jpg?auto=webp&fit=crop&height=1200&width=1200",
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
