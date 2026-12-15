import PolicyPage from "@/components/PolicyPage";

export const metadata = { title: "Terms & Conditions | Vaandu Books" };

export default function Terms() {
  return (
    <PolicyPage title="Terms & Conditions">
      <p>
        Welcome to Vaandu Books, a Tamil children&apos;s book publisher in India. By
        using this website and placing an order, you agree to these terms.
      </p>

      <h2 className="text-lg font-bold">Products and prices</h2>
      <p>
        All prices are in Indian Rupees (₹). We may change prices or products at
        any time, but the price you see when you pay is the price you are charged.
        Colours in photos may look slightly different on your screen.
      </p>

      <h2 className="text-lg font-bold">Orders and payment</h2>
      <p>
        You can order online or on WhatsApp. Online payments are processed securely
        by Razorpay, and we never see or store your card, UPI or bank details. Please
        make sure your name, phone number, address and pincode are correct. We are
        not responsible for delays or failed delivery caused by wrong details.
      </p>

      <h2 className="text-lg font-bold">Cancellations, refunds and replacements</h2>
      <p>
        Orders cannot be cancelled, and we do not offer refunds. Damaged items are
        replaced as described in our{" "}
        <a href="/refund-policy" className="underline">Refund & Cancellation Policy</a>.
      </p>

      <h2 className="text-lg font-bold">Shipping</h2>
      <p>
        Delivery details are in our{" "}
        <a href="/shipping-policy" className="underline">Shipping Policy</a>.
      </p>

      <h2 className="text-lg font-bold">Customised products</h2>
      <p>
        Items with a child&apos;s name are made to order. Please check the spelling
        before you pay.
      </p>

      <h2 className="text-lg font-bold">Our content</h2>
      <p>
        The stories, characters, illustrations, photos and design on this website
        belong to Vaandu Books. Please do not copy, sell or reuse them without our
        written permission.
      </p>

      <h2 className="text-lg font-bold">Reading age</h2>
      <p>
        The reading age shown on each book is only a guide. Parents and guardians
        should decide what suits their child.
      </p>

      <h2 className="text-lg font-bold">Limits of responsibility</h2>
      <p>
        We try to keep this website accurate and available, but we cannot promise it
        will always be free of errors or interruptions. Delivery times are
        estimates, and courier delays are outside our control.
      </p>

      <h2 className="text-lg font-bold">Governing law</h2>
      <p>These terms are governed by the laws of India.</p>

      <h2 className="text-lg font-bold">Changes to these terms</h2>
      <p>
        We may update these terms from time to time. The latest version is always
        on this page.
      </p>

      <h2 className="text-lg font-bold">Contact us</h2>
      <p>WhatsApp: +91 76048 83551</p>
    </PolicyPage>
  );
}