// import express from "express";
// import cors from "cors"
// import dotenv from "dotenv";
// import Stripe from "stripe";

// dotenv.config();
// const app=express()
// const stripe=new Stripe(process.env.STRIPE_SECRET_KEY)

// app.use(cors({origin:process.env.CLIENT_URL}))
// app.use(express.json())

// //create checckout session stripe

// app.post("/create-checkout-session",async(req,res)=>{
//     try {
//         const {product}=req.body;
//         const session=await stripe.checkout.sessions.create({
//             payment_method_types:["card"],
//             line_items:[
//                 {
//                     price_data:{
//                         currency:"usd",
//                         product_data:{
//                             name:product.name,
//                             images:[product.image],
//                         },
//                         unit_amount:product.price*100
//                     },
//                     quantity:1
//                 }
//             ],
//             mode:"payment",
//             success_url:`${process.env.CLIENT_URL}/success`,
//             cancel_url:`${process.env.CLIENT_URL}/cancel`
//         })

//         res.json({url:session.url})
        
//     } catch (error) {
//         res.status(500).json({error:error.message})
//     }
// })

// app.listen(5000,()=>{
//     console.log("Running on PORT: 5000");
    
// })

// server/index.js (or similar)
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import Stripe from "stripe";

dotenv.config();
const app = express();
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY, { apiVersion: "2022-11-15" });

app.use(cors({ origin: process.env.CLIENT_URL || "http://localhost:3000" }));
app.use(express.json());

app.post("/create-payment-intent", async (req, res) => {
  try {
    const { amount, currency = "usd", name, email, shipping } = req.body;
    if (!amount) return res.status(400).json({ error: "Amount is required" });

   
    const paymentIntent = await stripe.paymentIntents.create({
      amount, 
      currency,
      receipt_email: email,
      automatic_payment_methods: { enabled: true }, 
      metadata: { integration_check: "embedded_elements" },
      
      shipping: shipping
        ? {
            name: shipping.name,
            address: {
              line1: shipping.address.line1,
              line2: shipping.address.line2 || "",
              city: shipping.address.city,
              state: shipping.address.state,
              postal_code: shipping.address.postal_code,
              country: shipping.address.country || "US",
            },
          }
        : undefined,
    });

    return res.json({ clientSecret: paymentIntent.client_secret });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: err.message });
  }
});

app.listen(process.env.PORT || 5000, () => {
  console.log("Server running on port", process.env.PORT || 5000);
});
