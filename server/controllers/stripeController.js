import Stripe from 'stripe';
import Order from '../models/Order.js';
import { sendOrderConfirmationEmail } from '../utils/emailService.js';
import dotenv from 'dotenv';
dotenv.config();

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || 'sk_test_placeholder_key_to_prevent_crash');

export const stripeWebhook = async (req, res) => {
  const sig = req.headers['stripe-signature'];
  let event;

  try {
    // Requires raw body (express.raw) in server.js
    event = stripe.webhooks.constructEvent(req.body, sig, process.env.STRIPE_WEBHOOK_SECRET);
  } catch (err) {
    console.error(`Webhook Error: ${err.message}`);
    return res.status(400).send(`Webhook Error: ${err.message}`);
  }

  // Handle the checkout.session.completed event
  if (event.type === 'checkout.session.completed') {
    const session = event.data.object;
    
    try {
      // Find the order that was placed before redirecting to Stripe
      const order = await Order.findById(session.metadata.orderId);
      
      if (order) {
        order.isPaid = true;
        order.paidAt = Date.now();
        order.paymentResult = {
          id: session.payment_intent,
          status: session.payment_status,
          update_time: new Date().toISOString(),
          email_address: session.customer_details.email,
        };
        
        await order.save();
        
        // Trigger Email Notification
        await sendOrderConfirmationEmail(session.customer_details.email, order);
      }
    } catch (error) {
      console.error("Error processing successful payment webhook:", error);
    }
  }

// Return a 200 response to acknowledge receipt of the event
  res.send();
};

export const createCheckoutSession = async (req, res) => {
  const { orderItems, orderId } = req.body;

  try {
    const line_items = orderItems.map((item) => {
      return {
        price_data: {
          currency: 'usd',
          product_data: {
            name: item.name,
            images: [item.image],
          },
          unit_amount: Math.round(item.price * 100),
        },
        quantity: item.quantity,
      };
    });

    // Add Tax
    const taxAmount = orderItems.reduce((acc, item) => acc + (item.price * item.quantity), 0) * 0.08;
    line_items.push({
      price_data: {
        currency: 'usd',
        product_data: {
          name: 'Sales Tax (8%)',
        },
        unit_amount: Math.round(taxAmount * 100),
      },
      quantity: 1,
    });

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      line_items,
      mode: 'payment',
      success_url: `${process.env.CLIENT_URL}/payment-success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${process.env.CLIENT_URL}/payment-failed`,
      metadata: {
        orderId: orderId.toString(),
      }
    });

    res.json({ id: session.id, url: session.url });
  } catch (error) {
    console.error("Stripe Session Error:", error);
    res.status(500).json({ message: 'Failed to create Stripe session' });
  }
};
