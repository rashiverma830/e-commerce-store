import { StaticPage } from '../components/StaticPage';

export function PrivacyPolicy() {
  return (
    <StaticPage title="Privacy Policy">
      <h3>1. Information We Collect</h3>
      <p>We collect information that you provide directly to us, including when you create an account, make a purchase, or contact customer support.</p>
      
      <h3>2. How We Use Your Information</h3>
      <p>We use the information we collect to provide, maintain, and improve our services, to process your transactions, and to communicate with you.</p>
      
      <h3>3. Information Sharing</h3>
      <p>We do not share your personal information with third parties except as described in this privacy policy or as required by law.</p>
      
      <h3>4. Security</h3>
      <p>We take reasonable measures to help protect your personal information from loss, theft, misuse, and unauthorized access.</p>
    </StaticPage>
  );
}

export function Terms() {
  return (
    <StaticPage title="Terms & Conditions">
      <h3>1. Acceptance of Terms</h3>
      <p>By accessing and using this website, you accept and agree to be bound by the terms and provision of this agreement.</p>
      
      <h3>2. User Accounts</h3>
      <p>You are responsible for maintaining the confidentiality of your account and password and for restricting access to your computer.</p>
      
      <h3>3. Pricing and Availability</h3>
      <p>All prices are subject to change without notice. We reserve the right to modify or discontinue products at any time.</p>
    </StaticPage>
  );
}

export function RefundPolicy() {
  return (
    <StaticPage title="Refund Policy">
      <h3>1. Return Window</h3>
      <p>We accept returns within 30 days of delivery. Items must be unworn, unwashed, and have original tags attached.</p>
      
      <h3>2. Refund Process</h3>
      <p>Once we receive your return, please allow 5-7 business days for your refund to be processed to your original payment method.</p>
      
      <h3>3. Non-Returnable Items</h3>
      <p>Sale items, intimates, and customized products are final sale and cannot be returned.</p>
    </StaticPage>
  );
}

export function FAQ() {
  return (
    <StaticPage title="Frequently Asked Questions">
      <h3>What is your shipping policy?</h3>
      <p>We offer free standard shipping on all orders over $150. Expedited shipping is available at checkout.</p>
      
      <h3>Do you ship internationally?</h3>
      <p>Yes, we ship to most countries worldwide. International shipping rates are calculated at checkout.</p>
      
      <h3>How can I track my order?</h3>
      <p>Once your order ships, you will receive an email with tracking information.</p>
    </StaticPage>
  );
}

export function About() {
  return (
    <StaticPage title="About Us">
      <p>Luxe is a premium lifestyle brand dedicated to minimalist design and exceptional quality.</p>
      <p>Founded with the belief that less is more, our collections focus on essential silhouettes, superior fabrics, and timeless aesthetics.</p>
      <p>We partner with ethical manufacturers worldwide to bring our vision to life without compromising our values.</p>
    </StaticPage>
  );
}

export function Contact() {
  return (
    <StaticPage title="Contact Us">
      <p>We're here to help. Reach out to our customer service team with any questions or concerns.</p>
      
      <h3>Email</h3>
      <p>support@luxestore.com</p>
      
      <h3>Phone</h3>
      <p>+1 (555) 123-4567</p>
      
      <h3>Hours</h3>
      <p>Monday - Friday, 9am - 5pm EST</p>
    </StaticPage>
  );
}
