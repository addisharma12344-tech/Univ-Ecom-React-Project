

import React, { useState } from "react";
import axios from "axios";
import Header from "../../components/Header";


import {
Elements,
CardElement,
useStripe,
useElements
} from "@stripe/react-stripe-js";

const stripePromise = loadStripe(""); // apni stripe public key

function CheckoutForm(){

const stripe = useStripe();
const elements = useElements();

const [showPayment,setShowPayment] = useState(false);

const [form,setForm] = useState({
name:"",
email:"",
phone:"",
address:"",
city:"",
state:"",
postalCode:""
});

const changeHandler=(e)=>{
setForm({...form,[e.target.name]:e.target.value});
};

const startPayment=()=>{

// pehle details check
if(!form.name || !form.email || !form.phone){
alert("Please fill details first");
return;
}

setShowPayment(true);

};


// FINAL PAYMENT
const pay = async ()=>{

const token = localStorage.getItem("token");

try{

// create payment intent
const res = await axios.post(
"http://localhost:8080/api/cart/create-payment-intent",
{},
{
headers:{
Authorization:`Bearer ${token}`
}
}
);

const clientSecret = res.data.clientSecret;

// stripe confirm
const result = await stripe.confirmCardPayment(clientSecret,{
payment_method:{
card:elements.getElement(CardElement)
}
});

if(result.error){

alert(result.error.message);

}else{

if(result.paymentIntent.status === "succeeded"){

// order confirm
await axios.post(
"http://localhost:8080/api/cart/confirm-order",
form,
{
headers:{
Authorization:`Bearer ${token}`
}
}
);

alert("Order Placed Successfully 🎉");

}

}

}catch(err){

console.log(err);
alert("Payment Failed");

}

};


return(

<div className="container mt-4">

<h2>Checkout</h2>


{/* USER DETAILS FORM */}

<input
className="form-control mb-2"
name="name"
placeholder="Name"
onChange={changeHandler}
/>

<input
className="form-control mb-2"
name="email"
placeholder="Email"
onChange={changeHandler}
/>

<input
className="form-control mb-2"
name="phone"
placeholder="Phone"
onChange={changeHandler}
/>

<input
className="form-control mb-2"
name="address"
placeholder="Address"
onChange={changeHandler}
/>

<input
className="form-control mb-2"
name="city"
placeholder="City"
onChange={changeHandler}
/>

<input
className="form-control mb-2"
name="state"
placeholder="State"
onChange={changeHandler}
/>

<input
className="form-control mb-2"
name="postalCode"
placeholder="Postal Code"
onChange={changeHandler}
/>


{/* PAYMENT BUTTON */}

<br/>

<button
className="btn btn-primary"
onClick={startPayment}
>

Pay & Place Order

</button>


{/* STRIPE CARD */}

{showPayment && (

<div className="mt-4 border p-3">

<h5>Enter Card Details</h5>

<CardElement/>

<button
className="btn btn-success mt-3"
onClick={pay}
>

Confirm Payment

</button>

</div>

)}

</div>

);

}


function Checkout(){

return(

<div>

<Header/>

<Elements stripe={stripePromise}>

<CheckoutForm/>

</Elements>

</div>

);

}

export default Checkout;

