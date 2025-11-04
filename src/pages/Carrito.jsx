import React, { useState } from 'react';
// 1. ¡Importamos MÁS hooks del carrito!
import { useCart } from '../context/CartContext';
// 2. IMPORTAMOS EL CSS
import './Carrito.css'; 

// Datos de los productos (de tu HTML)
const products = [
  { titulo: "Alisado Brasileño", img: "/IMAGENES/alisado brasileño.jpg", precio: "S/180" },
  { titulo: "Corte y tinte", img: "/IMAGENES/corte y tinte.jpg", precio: "S/110" },
  { titulo: "UÑAS ACRÍLICAS", img: "/IMAGENES/uñas.jpeg", precio: "S/80" },
  { titulo: "LACEADO JAPONES", img: "/IMAGENES/alisado-japones.jpg", precio: "S/180" },
  { titulo: "MECHAS BALAYAGE", img: "/IMAGENES/mechas balayage.jpeg", precio: "S/240" },
  { titulo: "MECHAS LOCALIZADAS", img: "/IMAGENES/mechas localizadas.jpeg", precio: "S/180" },
  { titulo: "CORTE PARA VARON", img: "/IMAGENES/varon.jpeg", precio: "S/20" },
  { titulo: "TINTES", img: "/IMAGENES/tintes.jpeg", precio: "S/80" },
  { titulo: "MAQUILLAJE", img: "/IMAGENES/maquillaje.jpg", precio: "S/120" },
];

function Carrito() {
  // 3. Obtenemos TODO del "cerebro"
  const { 
    cartItems, 
    isCartVisible, // ¡NUEVO!
    addToCart, 
    removeFromCart, 
    updateQuantity, 
    getTotal,
    clearCart // ¡NUEVO!
  } = useCart();
  
  // ¡NUEVO! Estado para el mensaje de 'gracias' (reemplaza tu alert)
  const [showGracias, setShowGracias] = useState(false);

  // 4. Migramos tu script 'pagarClicked' de app.js
  const handlePagarClick = () => {
    setShowGracias(true); // Muestra el mensaje
    clearCart(); // Limpia el carrito y lo oculta

    // Oculta el mensaje de 'gracias' después de 3 segundos
    setTimeout(() => {
      setShowGracias(false);
    }, 3000);
  };

  return (
    <> 
      <div className="carrito-banner" style={{ paddingTop: '100px' }}>
        <h1>Carrito de compras</h1>
      </div>

      {/* 5. Aplicamos la clase dinámica para mostrar/ocultar el carrito */}
      <section className={isCartVisible ? 'contenedor cart-visible' : 'contenedor'}>
        
        {/* === CONTENEDOR DE PRODUCTOS === */}
        <div className="contenedor-items">
          {products.map((product) => (
            <div className="item" key={product.titulo}>
              <span className="titulo-item">{product.titulo}</span>
              <img src={product.img} alt={product.titulo} className="img-item" />
              <span className="precio-item">{product.precio}</span>
              <button 
                className="boton-item" 
                // addToCart ahora también hace visible el carrito
                onClick={() => addToCart(product)}
              >
                Agregar al Carrito
              </button>
            </div>
          ))}
        </div>

        {/* === CARRITO DE COMPRAS === */}
        {/* La clase 'cart-visible' en el padre controla este div */}
        <div className="carrito" id="carrito">
          <div className="header-carrito">
            <h2>Tu Carrito</h2>
          </div>

          <div className="carrito-items">
            {cartItems.length === 0 ? (
              <p style={{ textAlign: 'center', padding: '20px' }}>Tu carrito está vacío</p>
            ) : (
              cartItems.map((item) => (
                <div className="carrito-item" key={item.titulo}>
                  <img src={item.img} width="80px" alt={item.titulo} />
                  <div className="carrito-item-detalles">
                    <span className="carrito-item-titulo">{item.titulo}</span>
                    <div className="selector-cantidad">
                      <i 
                        className="fa-solid fa-minus restar-cantidad"
                        onClick={() => updateQuantity(item.titulo, item.cantidad - 1)}
                      ></i>
                      <input type="text" value={item.cantidad} className="carrito-item-cantidad" readOnly />
                      <i 
                        className="fa-solid fa-plus sumar-cantidad"
                        onClick={() => updateQuantity(item.titulo, item.cantidad + 1)}
                      ></i>
                    </div>
                    <span className="carrito-item-precio">{item.precio}</span>
                  </div>
                  <span className="btn-eliminar" onClick={() => removeFromCart(item.titulo)}>
                    <i className="fa-solid fa-trash"></i>
                  </span>
                </div>
              ))
            )}
          </div>
          <div className="carrito-total">
            <div className="fila">
              <strong>Tu Total</strong>
              <span className="carrito-precio-total">
                S/{getTotal().toFixed(2)}
              </span>
            </div>
            {/* 6. Lógica para mostrar mensaje de "Gracias" */}
            {showGracias ? (
              <p style={{textAlign: 'center', fontSize: '1.2rem', color: 'green', padding: '20px 0'}}>
                ¡Gracias por tu compra!
              </p>
            ) : (
              <button className="btn-pagar" onClick={handlePagarClick} disabled={cartItems.length === 0}>
                Pagar <i className="fa-solid fa-bag-shopping"></i>
              </button>
            )}
          </div>
        </div>
      </section>
    </>
  );
}

export default Carrito;

