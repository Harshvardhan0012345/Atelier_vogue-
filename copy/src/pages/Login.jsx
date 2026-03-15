
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import loginHeroImg from '@/assets/login-hero.jpg';
import { toast } from "sonner";

const Login = () => {
  const [activeTab, setActiveTab] = useState('login');
  const navigate = useNavigate();

  // Form State
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');

  // Validation Errors
  const [phoneError, setPhoneError] = useState('');
  const [emailError, setEmailError] = useState('');
  const [passwordError, setPasswordError] = useState('');

  // PHONE VALIDATION
  const handlePhoneChange = (e) => {
    const value = e.target.value;

    // Allow only digits
    if (!/^\d*$/.test(value)) {
      setPhoneError('Phone number accepts only digits.');
      toast.error('Phone number accepts only digits.');
      return;
    }

    setPhone(value);

    // Check if exactly 10 digits
    if (value.length > 0 && value.length !== 10) {
      setPhoneError('Please enter 10 digit number only.');
    } else {
      setPhoneError('');
    }
  };

  // EMAIL VALIDATION
  const handleEmailChange = (e) => {
    const value = e.target.value;
    setEmail(value);

    if (activeTab === 'login' && (value.toLowerCase() === 'admin' || value.toLowerCase() === 'seller')) {
      setEmailError('');
    } 
    else if (value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
      setEmailError('Please enter a valid email format.');
    } 
    else {
      setEmailError('');
    }
  };

  // PASSWORD VALIDATION
  const handlePasswordChange = (e) => {
    const value = e.target.value;
    setPassword(value);

    if (activeTab === 'signup' && value && !/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/.test(value)) {
      setPasswordError('Password must be 8+ chars and contain uppercase, lowercase, and a number.');
    } 
    else {
      setPasswordError('');
    }
  };

  // AUTH SUBMIT
  const handleAuth = (e) => {
    e.preventDefault();

    if (!email || !password || (activeTab === 'signup' && (!fullName || !phone))) {
      toast.error('Please fill out all required fields properly.');
      return;
    }

    if (emailError || passwordError || phoneError) {
      toast.error('Please fix form errors before proceeding.');
      return;
    }

    // Extra phone validation
    if (activeTab === 'signup' && phone.length !== 10) {
      toast.error("Phone number must contain exactly 10 digits.");
      setPhoneError("Please enter 10 digit number only.");
      return;
    }

    if (activeTab === 'login') {

      if (email.toLowerCase() === 'admin' && password === 'admin123') {
        localStorage.setItem('isAuthenticated', 'true');
        localStorage.setItem('userProfile', JSON.stringify({ fullName: 'Admin', email }));
        toast.success("Welcome Admin!");
        navigate('/admin');
      } 
      else if (email.toLowerCase() === 'seller' && password === 'seller123') {
        localStorage.setItem('isAuthenticated', 'true');
        localStorage.setItem('userProfile', JSON.stringify({ fullName: 'Seller', email }));
        toast.success("Welcome Seller!");
        navigate('/seller');
      } 
      else {
        localStorage.setItem('isAuthenticated', 'true');
        localStorage.setItem('userProfile', JSON.stringify({ fullName: email, email }));
        toast.success("Login successful!");
        navigate('/dashboard');
      }

    } else {

      toast.success("Account created successfully! Please log in.");

      setActiveTab('login');
      setPhone('');
      setFullName('');
      setPassword('');
      setEmail('');
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-1 grid grid-cols-1 lg:grid-cols-2">

        {/* FORM SIDE */}
        <div className="flex items-center justify-center px-4 py-16 lg:px-16">
          <div className="w-full max-w-md">

            {/* TABS */}
            <div className="flex gap-8 mb-10 border-b border-border">

              <button
                type="button"
                onClick={() => { 
                  setActiveTab('login'); 
                  setPhoneError('');
                  setEmailError('');
                  setPasswordError('');
                }}
                className={`pb-4 text-xs tracking-[0.2em] uppercase font-medium border-b-2 
                ${activeTab === 'login'
                  ? 'border-foreground text-foreground'
                  : 'border-transparent text-muted-foreground'}`}
              >
                Login
              </button>

              <button
                type="button"
                onClick={() => { 
                  setActiveTab('signup'); 
                  setPhoneError('');
                  setEmailError('');
                  setPasswordError('');
                }}
                className={`pb-4 text-xs tracking-[0.2em] uppercase font-medium border-b-2 
                ${activeTab === 'signup'
                  ? 'border-foreground text-foreground'
                  : 'border-transparent text-muted-foreground'}`}
              >
                Sign Up
              </button>

            </div>

            {/* FORM */}
            <form onSubmit={handleAuth} className="form animate-fade-in">

              {activeTab === 'signup' && (
                <>
                  {/* FULL NAME */}
                  <div>
                    <label className="text-xs uppercase block mb-2">Full Name</label>
                    <input
                      type="text"
                      className="w-full border px-4 py-3 text-sm"
                      placeholder="Jane Doe"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                    />
                  </div>

                  {/* PHONE */}
                  <div className="mt-4">
                    <label className="text-xs uppercase block mb-2">Phone Number</label>

                    <input
                      type="tel"
                      maxLength={10}
                      placeholder="e.g. 1234567890"
                      value={phone}
                      onChange={handlePhoneChange}
                      className={`w-full border px-4 py-3 text-sm
                      ${phoneError
                        ? 'border-red-500'
                        : 'border-gray-300'}`}
                    />

                    {phoneError && (
                      <p className="text-xs text-red-500 mt-2">
                        {phoneError}
                      </p>
                    )}
                  </div>
                </>
              )}

              {/* EMAIL */}
              <div className="mt-4">
                <label className="text-xs uppercase block mb-2">
                  {activeTab === 'login'
                    ? 'Username or Email'
                    : 'Email'}
                </label>

                <input
                  type="text"
                  value={email}
                  onChange={handleEmailChange}
                  className={`w-full border px-4 py-3 text-sm
                  ${emailError
                    ? 'border-red-500'
                    : 'border-gray-300'}`}
                />

                {emailError && (
                  <p className="text-xs text-red-500 mt-2">
                    {emailError}
                  </p>
                )}
              </div>

              {/* PASSWORD */}
              <div className="mt-4">
                <label className="text-xs uppercase block mb-2">Password</label>

                <input
                  type="password"
                  value={password}
                  onChange={handlePasswordChange}
                  className={`w-full border px-4 py-3 text-sm
                  ${passwordError
                    ? 'border-red-500'
                    : 'border-gray-300'}`}
                />

                {passwordError && (
                  <p className="text-xs text-red-500 mt-2">
                    {passwordError}
                  </p>
                )}
              </div>

              {/* FORGOT PASSWORD */}
              {activeTab === 'login' && (
                <div className="flex justify-end mt-2">
                  <Link to="/" className="text-xs underline">
                    Forgot password?
                  </Link>
                </div>
              )}

              {/* SUBMIT BUTTON */}
              <button
                type="submit"
                className="w-full mt-6 bg-black text-white py-3"
              >
                {activeTab === 'login'
                  ? 'Login'
                  : 'Create Account'}
              </button>

            </form>
          </div>
        </div>

        {/* HERO IMAGE */}
        <div className="hidden lg:block relative">
          <img
            src={loginHeroImg}
            alt="fashion"
            className="absolute w-full h-full object-cover"
          />
        </div>

      </main>

      <Footer />
    </div>
  );
};

export default Login;

