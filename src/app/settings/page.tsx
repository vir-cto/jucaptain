import ProfileSubpage from "@/components/profile/ProfileSubpage";

export default function SettingsPage() {
  return (
    <ProfileSubpage title="System Preferences" description="Manage your JuCaptain app preferences.">
      <p className="rounded-xl bg-gray-50 p-4 text-sm text-gray-600">
        Preference controls and storage have not been connected yet.
      </p>
    </ProfileSubpage>
  );
}
