import { getUserProfile } from "@/lib/data";
import ProfileClient from "./profile-client";

export default async function ProfilePage() {
  const userProfile = await getUserProfile();
  return (
    <div className="container mx-auto px-4 py-8 md:py-12">
       <div className="text-left mb-8">
        <h1 className="text-4xl md:text-5xl font-headline text-foreground">My Aura</h1>
        <p className="mt-2 text-lg text-muted-foreground font-body">
          Manage your profile, view your history, and get personalized recommendations.
        </p>
      </div>
      <ProfileClient userProfile={userProfile} />
    </div>
  );
}
