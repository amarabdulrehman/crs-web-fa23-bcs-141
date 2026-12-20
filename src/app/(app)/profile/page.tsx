// Task 2: student profile form.
import type { Metadata } from 'next';
import { getMyProfile } from '@/features/profile/api';
import ProfileForm from '@/features/profile/ProfileForm';

export const metadata: Metadata = { title: 'My profile' };

export default async function ProfilePage() {
  const profile = await getMyProfile();
  return (
    <section aria-labelledby="profile-heading" className="space-y-4">
      <div>
        <h1 id="profile-heading" className="text-2xl font-semibold">My profile</h1>
        <p className="text-sm text-muted-foreground">
          Server errors to try: email <code>taken@cuilahore.edu.pk</code> gives 409 EMAIL_TAKEN on the email field;
          name <code>crash</code> gives a 503 shown above the button.
        </p>
      </div>
      <ProfileForm initial={profile} />
    </section>
  );
}
