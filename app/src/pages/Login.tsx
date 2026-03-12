import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Eye, EyeOff, Mail, Lock, Phone, ArrowLeft } from 'lucide-react';
import { toast } from 'sonner';

export default function Login() {
  const navigate = useNavigate();
  const [loginMethod, setLoginMethod] = useState<'email' | 'phone'>('email');
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    email: '',
    phone: '',
    password: '',
    rememberMe: false,
  });
  const [isLoading, setIsLoading] = useState(false);

  const handleSendOTP = async (e: React.FormEvent) => {
    e.preventDefault();
    
    const contactValue = loginMethod === 'email' ? formData.email : formData.phone;
    
    if (!contactValue) {
      toast.error(`Please enter your ${loginMethod === 'email' ? 'email address' : 'phone number'}`);
      return;
    }

    if (loginMethod === 'email' && !formData.email.includes('@')) {
      toast.error('Please enter a valid email address');
      return;
    }

    if (loginMethod === 'phone' && formData.phone.length < 10) {
      toast.error('Please enter a valid phone number');
      return;
    }

    setIsLoading(true);
    
    // Simulate OTP sending
    setTimeout(() => {
      const otp = Math.floor(100000 + Math.random() * 900000).toString();
      // Store OTP in sessionStorage for verification
      sessionStorage.setItem('loginOTP', otp);
      sessionStorage.setItem('loginContact', contactValue);
      sessionStorage.setItem('loginMethod', loginMethod);
      
      toast.success(`OTP sent to your ${loginMethod === 'email' ? 'email' : 'phone'}!`);
      toast.info(`Your OTP is: ${otp} (Demo purposes only)`);
      
      navigate('/verify-otp', { state: { fromLogin: true } });
      setIsLoading(false);
    }, 1500);
  };

  return (
    <div className="min-h-screen flex">
      {/* Left Side - Form */}
      <div className="flex-1 flex flex-col items-center justify-center p-6 md:p-12 bg-white">
        {/* Back Button */}
        <Link to="/" className="absolute top-6 left-6 flex items-center gap-2 text-gray-600 hover:text-[#F97316] transition-colors">
          <ArrowLeft className="w-5 h-5" />
          <span>Back to Home</span>
        </Link>

        <div className="w-full max-w-md">
          {/* Logo */}
          <div className="text-center mb-8">
            <Link to="/" className="inline-flex items-center gap-2">
              <div className="w-10 h-10 bg-[#F97316] rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-xl">E</span>
              </div>
              <span className="text-2xl font-bold text-[#1E3A5F] font-['Poppins']">
                ElderCare <span className="text-[#F97316]">Connect</span>
              </span>
            </Link>
          </div>

          <div className="text-center mb-8">
            <h1 className="text-2xl font-bold text-[#1E3A5F] mb-2 font-['Poppins']">
              Log in to ElderCare Connect
            </h1>
            <p className="text-gray-500">
              Welcome back! Please log in to your account.
            </p>
          </div>

          {/* Login Method Toggle */}
          <div className="flex gap-2 mb-6 bg-gray-100 p-1 rounded-xl">
            <button
              type="button"
              onClick={() => setLoginMethod('email')}
              className={`flex-1 py-2 px-4 rounded-lg text-sm font-medium transition-all ${
                loginMethod === 'email'
                  ? 'bg-white text-[#F97316] shadow-sm'
                  : 'text-gray-600 hover:text-gray-800'
              }`}
            >
              <Mail className="w-4 h-4 inline mr-2" />
              Email
            </button>
            <button
              type="button"
              onClick={() => setLoginMethod('phone')}
              className={`flex-1 py-2 px-4 rounded-lg text-sm font-medium transition-all ${
                loginMethod === 'phone'
                  ? 'bg-white text-[#F97316] shadow-sm'
                  : 'text-gray-600 hover:text-gray-800'
              }`}
            >
              <Phone className="w-4 h-4 inline mr-2" />
              Phone
            </button>
          </div>

          <form onSubmit={handleSendOTP} className="space-y-5">
            {/* Email or Phone Input */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                {loginMethod === 'email' ? (
                  <><Mail className="w-4 h-4 inline mr-2" />Email Address</>
                ) : (
                  <><Phone className="w-4 h-4 inline mr-2" />Phone Number</>
                )}
              </label>
              <input
                type={loginMethod === 'email' ? 'email' : 'tel'}
                value={loginMethod === 'email' ? formData.email : formData.phone}
                onChange={(e) => 
                  setFormData({ 
                    ...formData, 
                    [loginMethod === 'email' ? 'email' : 'phone']: e.target.value 
                  })
                }
                placeholder={loginMethod === 'email' ? 'Enter your email' : 'Enter your phone number'}
                className="input-field"
                required
              />
            </div>

            {/* Password */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <Lock className="w-4 h-4 inline mr-2" />
                Password
              </label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  placeholder="Enter your password"
                  className="input-field pr-10"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            {/* Remember Me & Forgot Password */}
            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={formData.rememberMe}
                  onChange={(e) => setFormData({ ...formData, rememberMe: e.target.checked })}
                  className="w-4 h-4 text-[#F97316] rounded border-gray-300 focus:ring-[#F97316]"
                />
                <span className="text-sm text-gray-600">Remember Me</span>
              </label>
              <button type="button" className="text-sm text-[#F97316] hover:underline">
                Forgot Password?
              </button>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isLoading}
              className="btn-primary-orange w-full disabled:opacity-70"
            >
              {isLoading ? 'Sending OTP...' : 'Login'}
            </button>
          </form>

          {/* Sign Up Link */}
          <p className="text-center mt-6 text-gray-600">
            New to ElderCare Connect?{' '}
            <Link to="/signup" className="text-[#F97316] font-semibold hover:underline">
              Create an account
            </Link>
          </p>
        </div>
      </div>

      {/* Right Side - Illustration */}
      <div className="hidden lg:flex flex-1 bg-gradient-to-br from-blue-50 to-orange-50 items-center justify-center p-12">
        <div className="max-w-lg">
          <img
            src="/login-hero.jpg"
            alt="ElderCare Login"
            className="rounded-2xl shadow-2xl mb-8"
          />
          <div className="text-center">
            <h2 className="text-2xl font-bold text-[#1E3A5F] mb-2 font-['Poppins']">
              Your Safety, Our Priority
            </h2>
            <p className="text-gray-600">
              Connect with trusted volunteers and get the care you need, when you need it.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
