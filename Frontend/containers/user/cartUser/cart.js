import React, { useEffect, useState } from "react";
import Header from "../../../components/Header";
import { useLocation, useNavigate } from "react-router-dom";
import axios from "axios";
import ROUTES from "../../../navigations/Route";

function useQuery(){
    const{search}=useLocation();
  return React.useMemo(()=> new URLSearchParams(search),[search]);
}

function Cart() {

  const navigate = useNavigate();

  const [cartItems, setCartItems] = useState([]);
  const [totalPrice, setTotalPrice] = useState(0);

  const token = localStorage.getItem("token");
  const stripePromise = loadStripe("");

  // GET CART ITEMS
  const getCartItems = async () => {

    try {

      const res = await axios.get(
        "http://localhost:8080/api/cart",
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      setCartItems(res.data);

      const total = res.data.reduce((sum, item) => {
        return sum + item.total;
      }, 0);

      setTotalPrice(total);

    } catch (error) {

      console.log(error);
      alert("Failed to load cart");

    }

  };

  useEffect(() => {
    getCartItems();
  }, []);

  // INCREASE QTY
  const increaseQty = async (productId) => {

    try {

      await axios.post(
        "http://localhost:8080/api/cart/add",
        { productId },
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      getCartItems();

    } catch (error) {
      console.log(error);
    }

  };

  // DECREASE QTY
  const decreaseQty = async (productId) => {

    try {

      await axios.post(
        "http://localhost:8080/updateProductQty",
        { productId, type: "decrease" },
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      getCartItems();

    } catch (error) {
      console.log(error);
    }

  };
  // STRIPE PAYMENT
const handlePayment = async () => {

  try {

    const stripe = await stripePromise;

    const res = await axios.post(
      "http://localhost:8080/api/create-payment-intent",
      { amount: totalPrice },
      {
        headers: {
          Authorization: `Bearer ${token}`
        }
      }
    );

    const session = res.data;

    const result = await stripe.redirectToCheckout({
      sessionId: session.id
    });

    if (result.error) {
      alert(result.error.message);
    }

  } catch (error) {

    console.log(error);
    alert("Payment Failed");

  }

};

  const styles = {
    pageContainer: {
      backgroundColor: "#f0f2f5",
      minHeight: "100vh",
      paddingBottom: "80px",
    },
    wrapper: {
      maxWidth: "1000px",
      margin: "0 auto",
      padding: "20px",
    },
    headerRow: {
      display: "flex",
      justifyContent: "space-between",
      marginBottom: "25px",
    },
    title: {
      fontSize: "26px",
      fontWeight: "700",
    },
    card: {
      backgroundColor: "#fff",
      borderRadius: "15px",
      padding: "20px",
      marginBottom: "20px",
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
    },
    qtyBtn: {
      width: "30px",
      height: "30px",
      borderRadius: "50%",
      border: "none",
      cursor: "pointer",
    },
    summaryBar: {
      marginTop: "30px",
      backgroundColor: "white",
      padding: "20px",
      borderRadius: "15px",
      display: "flex",
      justifyContent: "space-between",
    },
  };

  return (

    <div style={styles.pageContainer}>

      <Header />

      <div style={styles.wrapper}>

        <div style={styles.headerRow}>
          <div style={styles.title}>
            Shopping Cart ({cartItems.length})
          </div>

          <button onClick={() => navigate(ROUTES.home.name)}>
            Continue Shopping
          </button>
        </div>

        {cartItems.length === 0 ? (
          <h3 style={{ textAlign: "center" }}>Your cart is empty</h3>
        ) : (
          <div>

            {cartItems.map((item, index) => (

              <div key={index} style={styles.card}>

                <div>

                  <h4>{item.name}</h4>
                  <p>Price: ₹{item.price}</p>

                </div>

                <div>

                  <button
                    style={styles.qtyBtn}
                    onClick={() => decreaseQty(item.productId)}
                  >
                    -
                  </button>

                  <span style={{ margin: "10px" }}>
                    {item.quantity}
                  </span>

                  <button
                    style={styles.qtyBtn}
                    onClick={() => increaseQty(item.productId)}
                  >
                    +
                  </button>

                </div>

                <div>
                  Total: ₹{item.total}
                </div>

              </div>

            ))}

            <div style={styles.summaryBar}>

              <h3>Total Amount: ₹ {totalPrice}</h3>

              <button onClick={() => navigate("/checkout")}>
                Checkout
              </button>

            </div>

          </div>
        )}

      </div>

    </div>

  );

}

export default Cart;



