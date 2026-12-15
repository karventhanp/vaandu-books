import PolicyPage from "@/components/PolicyPage";

export const metadata = { title: "Shipping Policy | Vaandu Books" };

export default function ShippingPolicy() {
  return (
    <PolicyPage title="Shipping Policy">
      <h2 className="text-lg font-bold">Where we deliver</h2>
      <p>We deliver across India through India Post and our courier partners.</p>

      <h2 className="text-lg font-bold">Delivery time</h2>
      <p>
        Most orders reach you within 3 to 7 days. Remote areas can take longer.
        Delivery times are estimates, and courier delays are outside our control.
      </p>

      <h2 className="text-lg font-bold">Delivery charge</h2>
      <p>
        A delivery charge is added at checkout. You will see the full total,
        including delivery, before you pay.
      </p>

      <h2 className="text-lg font-bold">Tracking your order</h2>
      <p>
        When your order is shipped, we message you the tracking number on WhatsApp.
        You can then check its status on our{" "}
        <a href="/track" className="underline">Track your order</a> page.
      </p>

      <h2 className="text-lg font-bold">Wrong or incomplete address</h2>
      <p>
        Please enter your full address and the correct pincode. If a parcel cannot
        be delivered because of a wrong or incomplete address, we may need to
        charge again to send it a second time.
      </p>

      <h2 className="text-lg font-bold">Damaged parcels</h2>
      <p>
        If your parcel arrives damaged, please read our{" "}
        <a href="/refund-policy" className="underline">Refund & Cancellation Policy</a>.
      </p>

      <h2 className="text-lg font-bold">Contact us</h2>
      <p>WhatsApp: +91 76048 83551</p>
    </PolicyPage>
  );
}