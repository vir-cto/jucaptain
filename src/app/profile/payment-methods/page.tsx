import ProfileSubpage from "@/components/profile/ProfileSubpage";

export default function PaymentMethodsPage() {
  return (
    <ProfileSubpage title="Linked Payment Methods" description="Manage payment methods associated with your captain account.">
      <p className="rounded-xl bg-gray-50 p-4 text-sm text-gray-600">
        Payment-method storage is not connected yet. Connect your approved payment provider or backend before enabling changes to payment details.
      </p>
    </ProfileSubpage>
  );
}
