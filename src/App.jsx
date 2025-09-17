import "./App.css";
import { Flexboxes } from "./api/Flexboxes.jsx";
import { firebaseClient } from "./firebaseClient.js";
import placeOrder from "./api/placeOrder";
import React, { useState, useEffect } from "react";
import { FaUser, FaHeart, FaShoppingBag } from "react-icons/fa";


// Product card
function ProductCard({ product, onAdd }) {
  return (
    <div className="card">
      <img src={product.image} alt={product.name} className="card__img" />
      <div className="card__body">
        <h3 className="card__title">{product.name}</h3>
        <p className="card__price">₹{product.price.toFixed(2)}</p>
        <button className="btn" onClick={() => onAdd(product)}>
          Add to cart
        </button>
      </div>
    </div>
  );
}

// Cart
function Cart({ items, onRemove, onCheckout }) {
  const total = items.reduce((s, it) => s + it.price * it.qty, 0);
  return (
    <aside className="cart">
      <h3>Cart</h3>
      {items.length === 0 ? (
        <p className="muted">Your cart is empty</p>
      ) : (
        <ul className="cart__list">
          {items.map((it) => (
            <li key={it.id} className="cart__item">
              <div>
                <strong>{it.name}</strong>
                <div className="muted">
                  ₹{it.price.toFixed(2)} × {it.qty}
                </div>
              </div>
              <div className="cart__actions">
                <button
                  className="btn--small"
                  onClick={() => onRemove(it.id)}
                >
                  
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}

      <div className="cart__footer">
        <div className="cart__total">
          Total: <strong>₹{total.toFixed(2)}</strong>
        </div>
        <button
          className="btn btn--primary"
          onClick={() => onCheckout(items)}
          disabled={items.length === 0}
        >
          Checkout
        </button>
      </div>
    </aside>
  );
}

// Header
function Header({ count }) {
  const handleClick = (item) => alert(`${item} clicked!`);

  return (
    <header className="header">
      <h1 className="brand">Skincare 4 U</h1>
      <nav className="nav">
        <div className="nav__item" onClick={() => handleClick("Profile")}>
          <FaUser style={{ marginRight: "6px" }} /> Profile
        </div>
        <div className="nav__item" onClick={() => handleClick("Wishlist")}>
          <FaHeart style={{ marginRight: "6px" }} /> Wishlist
        </div>
        <div className="nav__item" onClick={() => handleClick("Bag")}>
          <FaShoppingBag style={{ marginRight: "6px" }} /> Bag ({count})
        </div>
      </nav>
    </header>
  );
}


// Main App
export default function App() {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showFlexBoxes, setShowFlexBoxes] = useState(true);

  useEffect(() => {
    firebaseClient();

    async function fetchProducts() {
      setLoading(true);
      
      const data = [
        {
  
          id: "p1",
          name: "Hydrating Cleansers",
          price: 549,
          image:
            "https://www.cerave.com/-/media/project/loreal/brand-sites/cerave/americas/us/skincare/acne/acne/control-cleanser/acne-cleanser_front.jpg",
        },
        {
          id: "p2",
          name: "Face wash",
          price: 467,
          image:"https://images-static.nykaa.com/media/catalog/product/f/b/fbd93c9CLEAN00000001_03.jpg?tr=w-500",
        },
        {
          id: "p3",
          name: "Vitamin C Serum",
          price: 699,
          image:
            "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS4u-Ri5fRmy5eqo4w2BFhfMvm0j_-zBHt4tQ&s",
        },
        {
          id: "p4",
          name: "SPF50 Sunscreen",
          price: 399,
          image:
            "https://letshyphen.com/cdn/shop/files/matte.jpg?v=1737978892",
          },
        
      ];
      await new Promise((r) => setTimeout(r, 400));
      setProducts(data);
      setLoading(false);
    }

    fetchProducts();
  }, []);
 

  // Handlers are INSIDE App ✅
  function handleAdd(product) {
    setCart((prev) => {
      const exists = prev.find((p) => p.id === product.id);
      if (exists)
        return prev.map((p) =>
          p.id === product.id ? { ...p, qty: p.qty + 1 } : p
        );
      return [...prev, { ...product, qty: 1 }];
    });
  }

  function handleRemove(productId) {
    setCart((prev) =>
      prev
        .map((p) => (p.id === productId ? { ...p, qty: p.qty - 1 } : p))
        .filter((p) => p.qty > 0)
    );
  }
 
  

  async function handleCheckout(items) {
    const orderPayload = {
      createdAt: new Date().toISOString(),
      items: items.map((i) => ({
        id: i.id,
        name: i.name,
        price: i.price,
        qty: i.qty,
      })),
      total: items.reduce((s, i) => s + i.price * i.qty, 0),
      customer: { name: "Guest", email: "guest@example.com" },
    };

    try {
      const res = await placeOrder(orderPayload);
      if (res && res.success) {
        alert("Order placed! Order ID: " + res.orderId);
        setCart([]);
      } else {
        alert("Order failed. Try again.");
      }
    } catch (err) {
      console.error(err);
      alert("Error while placing order");
    }
  }

  // ✅ Single return
  return (
    
    <div className="app">
      
      <Header count={cart.reduce((s, i) => s + i.qty, 0)} />

      <main className="container">
        <div className="banner">
          <img src="http://t1.gstatic.com/images?q=tbn:ANd9GcQtLrtxGuF95XYGTAclbXwqPoQJwCTs3Z25fn5ZXMukJThRopUvULGCZYLZQ-lrFRGPd3C80PMR"  style ={{
            objectFit:"cover", width: "100ve", height:"500px", overflow:"hidden"}}></img>
            
            
           <u> <h2 onClick ={() => alert("Clicked!")}style={{fontSize:"30px", color:"#000000ff", fontFamily:"bold",fontStyle:"underline",paddingTop:"6px",}}>Contact Doctor </h2></u>
            <p>For better skin health contact Doctor </p>
            <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR6TPtr22K-l1Fmt2vPaRhBRGVIl992Jz7iAQ&s"
            style={{
              width:"20%", height:"20%",borderBottomLeftRadius: "50% 20%",borderBottomRightRadius: "50% 20%",borderTopRightRadius: "50% 20%",borderTopLeftRadius: "50% 20%",alignContent:"center"
            }}></img>
            
          <div>
            <form style={{paddingTop:"10px",backgroundColor:"#edf4f5ff", width:"45vh", height:"30vh", borderRadius:"10px"}}>
              <input type="text" placeholder="Enter your name" style={{padding:"10px", borderTopLeftRadius:"10px", borderBottomLeftRadius:"10px", paddingBottom:"7px"}}/>
              <button type="submit" style={{padding:"10px", borderTopRightRadius:"10px", borderBottomRightRadius:"10px", border:"none", backgroundColor:"#093439ff", color:"white", fontWeight:"bold",paddingBottom:"2px"}}>Submit</button>
            <br></br>
             
           <input type="text" placeholder="Enter your phone number" style={{padding:"10px", borderTopLeftRadius:"10px", borderBottomLeftRadius:"10px",paddingBottom:"7px"}}/>
              <button type="submit" style={{padding:"10px", borderTopRightRadius:"10px", borderBottomRightRadius:"10px", border:"none", backgroundColor:"#093439ff", color:"white", fontWeight:"bold",paddingBottom:"2px"}}>Submit</button>
          <br></br>
            
            <input type="text" placeholder="Enter your email" style={{padding:"10px", borderTopLeftRadius:"10px", borderBottomLeftRadius:"10px", paddingBottom:"7px"}}/>
              <button type="submit" style={{padding:"10px", borderTopRightRadius:"10px", borderBottomRightRadius:"10px", border:"none", backgroundColor:"#093439ff", color:"white", fontWeight:"bold",paddingBottom:"2px"}}>Submit</button>
           <br></br>

          </form>
         </div>
         </div>

         
      
        <section className="products">
         <div>
          <h1 style={{
            color: "#093439ff", textAlign:"center",}}>
              Featured products in lowest price
              </h1>
         </div>
          
          {loading ? (
            <p className="muted">Loading products…</p>
          ) : (
            <div className="grid">
              {products.map((p) => (
                <ProductCard key={p.id} product={p} onAdd={handleAdd} />
              ))}
            </div>
          )} 
        </section>

        

        <Cart
          items={cart}
          onRemove={handleRemove}
          onCheckout={handleCheckout}
        />
      </main>
    </div>
  );
}

  