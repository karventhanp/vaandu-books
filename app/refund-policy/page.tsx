import PolicyPage from "@/components/PolicyPage";

export const metadata = { title: "Refund & Cancellation Policy | Vaandu Books" };

export default function RefundPolicy() {
  return (
    <PolicyPage title="Refund & Cancellation Policy">
      <h2 className="text-lg font-bold">Cancellations</h2>
      <p>
        Once an order is placed and paid, it cannot be cancelled, because we start
        preparing it right away.
      </p>

      <h2 className="text-lg font-bold">Refunds</h2>
      <p>
        We do not offer refunds. Please check your items, colours and quantities
        before you pay.
      </p>

      <h2 className="text-lg font-bold">Damaged or broken items</h2>
      <p>
        If your item arrives broken or damaged, we will replace it free of charge.
        Please message us on WhatsApp within 48 hours of delivery with a clear
        photo (an unboxing video helps). We will check and send a replacement.
      </p>

      <h2 className="text-lg font-bold">Customised products</h2>
      <p>
        Badges with a child&apos;s name are made especially for you, so they cannot be
        returned or exchanged. Please check the spelling of the name before ordering.
        A replacement is given only if the item arrives damaged.
      </p>

      <h2 className="text-lg font-bold">Payment problems</h2>
      <p>
        If money is deducted from your account but your order is not confirmed, the
        amount is usually returned to your original payment method automatically
        within 5 to 7 working days. If you do not receive it, message us on WhatsApp.
      </p>

      <h2 className="text-lg font-bold">Contact us</h2>
      <p>WhatsApp: +91 76048 83551</p>
    </PolicyPage>
  );
}