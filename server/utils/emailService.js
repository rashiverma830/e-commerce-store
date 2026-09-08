import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY || 're_placeholder_key_to_prevent_crash');

export const sendOrderConfirmationEmail = async (email, order) => {
  try {
    const data = await resend.emails.send({
      from: 'Luxe Store <orders@luxestore.com>',
      to: [email],
      subject: 'Order Confirmation',
      html: `
        <h1>Thank you for your order!</h1>
        <p>Your order ID is <strong>${order._id}</strong>.</p>
        <p>We are currently processing it and will notify you when it ships.</p>
        <p>Total: $${order.totalPrice}</p>
      `,
    });
    console.log("Email sent successfully:", data);
  } catch (error) {
    console.error("Error sending email:", error);
  }
};
