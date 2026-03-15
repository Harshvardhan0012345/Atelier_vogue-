import { useNavigate } from 'react-router-dom';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

const UserDashboard = () => {
    const navigate = useNavigate();

    return (
        <div className="min-h-screen flex flex-col">
            <Navbar />
            <main className="flex-1 container mx-auto px-4 lg:px-8 py-16">
                <h1 className="text-3xl font-heading font-semibold mb-6">My Account</h1>
                <p className="text-muted-foreground mb-8">
                    Welcome to your personal dashboard. View your order history and update your profile.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="p-6 border border-border bg-card md:col-span-2">
                        <h2 className="text-lg font-medium mb-4">Recent Orders</h2>
                        <p className="text-sm text-muted-foreground">You have no recent orders.</p>
                    </div>
                    <div className="p-6 border border-border bg-card">
                        <h2 className="text-lg font-medium mb-4">Profile Details</h2>
                        <p className="text-sm">User: Standard</p>
                        <button
                            onClick={() => navigate('/profile')}
                            className="text-xs tracking-widest uppercase border-b border-foreground mt-4 pb-1 hover:text-muted-foreground"
                        >
                            Edit Profile
                        </button>
                    </div>
                </div>
            </main>
            <Footer />
        </div>
    );
};

export default UserDashboard;
