const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: process.env.SMTP_PORT,
  secure: process.env.SMTP_PORT == 465, // true for 465, false for other ports
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

const sendOrderConfirmation = async (order, customer) => {
  try {
    const mailOptions = {
      from: `"${process.env.EMAIL_FROM_NAME || 'Green Fly'}" <${process.env.EMAIL_FROM}>`,
      to: customer.email,
      subject: `Order Confirmed - ${order.id}`,
      html: `
        <div style="font-family: sans-serif; max-width: 600px; margin: auto; border: 1px solid #eee; padding: 20px; border-radius: 10px;">
          <h2 style="color: #1b5e20;">Thank you for your order, ${customer.fullName}!</h2>
          <p>Your order <strong>${order.id}</strong> has been received and is being processed.</p>
          <hr style="border: 0; border-top: 1px solid #eee; margin: 20px 0;" />
          <h3>Order Summary</h3>
          <table style="width: 100%; text-align: left;">
            <thead>
              <tr>
                <th>Item</th>
                <th>Qty</th>
                <th>Price</th>
              </tr>
            </thead>
            <tbody>
              ${order.items.map(item => `
                <tr>
                  <td>${item.title} (${item.sizeLabel})</td>
                  <td>${item.quantity}</td>
                  <td>₹${item.unitPrice * item.quantity}</td>
                </tr>
              `).join('')}
            </tbody>
          </table>
          <hr style="border: 0; border-top: 1px solid #eee; margin: 20px 0;" />
          <p style="font-size: 18px; font-weight: bold; color: #1b5e20;">Total: ₹${order.total}</p>
          <p><strong>Shipping Address:</strong><br />
          ${order.deliveryAddress.addressLine}, ${order.deliveryAddress.city}, ${order.deliveryAddress.state}, ${order.deliveryAddress.pincode}</p>
          <p style="color: #666; font-size: 12px; margin-top: 30px;">
            Green Fly - Your destination for organic products.
          </p>
        </div>
      `,
    };

    const info = await transporter.sendMail(mailOptions);
    console.log('Order confirmation email sent: ', info.messageId);
    return info;
  } catch (error) {
    console.error('Error sending order confirmation email:', error);
    // We don't want to fail the whole process if email fails, but we should log it
  }
};

module.exports = { sendOrderConfirmation };
