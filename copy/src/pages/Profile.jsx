import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { toast } from 'sonner';

const STORAGE_KEY = 'userProfile';

const defaultProfile = {
  fullName: '',
  email: '',
  phone: '',
  bio: '',
};
const Profile = () => {
  const navigate = useNavigate();
  const [profile, setProfile] = useState(defaultProfile);
  const [isSaving, setIsSaving] = useState(false);

  const handleLogout = () => {
    localStorage.removeItem('isAuthenticated');
    localStorage.removeItem(STORAGE_KEY);
    navigate('/login');
  };

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        setProfile(JSON.parse(stored));
      } catch {
        setProfile(defaultProfile);
      }
    }
  }, []);

  const updateField = (key, value) => {
    setProfile((prev) => ({ ...prev, [key]: value }));
  };

  const handleSave = (e) => {
    e.preventDefault();

    if (!profile.fullName.trim() || !profile.email.trim() || !profile.phone.trim()) {
      toast.error('Please fill out all required fields.');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(profile.email)) {
      toast.error('Please enter a valid email address.');
      return;
    }

    if (!/^\d{10}$/.test(profile.phone)) {
      toast.error('Phone number must be 10 digits.');
      return;
    }

    setIsSaving(true);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(profile));
    setTimeout(() => {
      setIsSaving(false);
      toast.success('Profile updated successfully!');
    }, 250);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-1 container mx-auto px-4 lg:px-8 py-16">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-3xl font-heading font-semibold mb-4">My Profile</h1>
          <p className="text-muted-foreground mb-8">
            Update your details below. Your changes are saved locally in the browser.
          </p>

          <form onSubmit={handleSave} className="space-y-6">
            <div>
              <label className="text-xs uppercase block mb-2">Full Name</label>
              <input
                value={profile.fullName}
                onChange={(e) => updateField('fullName', e.target.value)}
                className="w-full border px-4 py-3 text-sm"
                placeholder="Jane Doe"
              />
            </div>

            <div>
              <label className="text-xs uppercase block mb-2">Email</label>
              <input
                type="email"
                value={profile.email}
                onChange={(e) => updateField('email', e.target.value)}
                className="w-full border px-4 py-3 text-sm"
                placeholder="jane@example.com"
              />
            </div>

            <div>
              <label className="text-xs uppercase block mb-2">Phone</label>
              <input
                type="tel"
                maxLength={10}
                value={profile.phone}
                onChange={(e) => updateField('phone', e.target.value.replace(/\D/g, ''))}
                className="w-full border px-4 py-3 text-sm"
                placeholder="1234567890"
              />
            </div>

            <div>
              <label className="text-xs uppercase block mb-2">Bio</label>
              <textarea
                value={profile.bio}
                onChange={(e) => updateField('bio', e.target.value)}
                className="w-full border px-4 py-3 text-sm h-24"
                placeholder="Tell us a bit about yourself"
              />
            </div>

            <div className="flex flex-wrap gap-3">
              <button
                type="submit"
                className="bg-black text-white py-3 px-6"
                disabled={isSaving}
              >
                {isSaving ? 'Saving…' : 'Save Changes'}
              </button>
              <button
                type="button"
                className="py-3 px-6 border border-border"
                onClick={() => navigate('/dashboard')}
              >
                Back to Dashboard
              </button>
              <button
                type="button"
                className="py-3 px-6 border border-border text-red-600 hover:bg-red-50"
                onClick={handleLogout}
              >
                Logout
              </button>
            </div>
          </form>

          <div className="mt-12 p-6 border border-border bg-card">
            <h2 className="text-lg font-medium mb-3">Recent Activity</h2>
            <p className="text-sm text-muted-foreground">Your recent orders and activity will appear here once you start shopping.</p>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Profile;
