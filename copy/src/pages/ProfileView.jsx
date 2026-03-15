import Profile from "./Profile";
import Navbar from "@/components/Navbar";

const ProfileView = () => {
    return (
        <div className="min-h-screen flex flex-col">
            <Navbar />
            <main className="flex-1 container mx-auto px-4 lg:px-8 py-16">
                <h1 className="text-3xl font-heading font-semibold mb-6">My Profile</h1>
                <p className="text-muted-foreground mb-8">
                    Manage your personal information and update your profile details.
                </p>
                <Profile />
            </main>
        </div>
    );
}
