import { useState, useRef, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { ArrowLeft, RefreshCw, Shield } from 'lucide-react';
import { toast } from 'sonner';

export default function OTPVerification() {
  const navigate = useNavigate();
  const location = useLocation();
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [isLoading, setIsLoading] = useState(false);
  const [resendTimer, setResendTimer] = useState(30);
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  const fromSignup = location.state?.fromSignup;
  const fromLogin = location.state?.fromLogin;
  
  // Use fromLogin for logging
  console.log('OTP verification from:', fromSignup ? 'signup' : fromLogin ? 'login' : 'unknown');

  // Get contact info from sessionStorage
  const contactMethod = fromSignup 
    ? (sessionStorage.getItem('signupEmail') ? 'email' : 'phone')
    : sessionStorage.getItem('loginMethod');
  
  const contactValue = fromSignup
    ? (sessionStorage.getItem('signupEmail') || sessionStorage.getItem('signupPhone'))
    : sessionStorage.getItem('loginContact');

  const maskedContact = contactValue 
    ? contactMethod === 'email'
      ? contactValue.replace(/(.{2}).*(@.*)/, '$1***$2')
      : contactValue.replace(/(\d{2})\d+(\d{2})/, '$1******$2')
    : '';

  useEffect(() => {
    if (resendTimer > 0) {
      const timer = setTimeout(() => setResendTimer(resendTimer - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [resendTimer]);

  const handleChange = (index: number, value: string) => {
    if (value.length > 1) return;
    if (!/^\d*$/.test(value)) return;

    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    // Move to next input
    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handlePaste = (e: React.ClipboardEvent) => {
    e.preventDefault();
    const pastedData = e.clipboardData.getData('text').slice(0, 6);
    if (!/^\d+$/.test(pastedData)) return;

    const newOtp = [...otp];
    pastedData.split('').forEach((digit, index) => {
      if (index < 6) newOtp[index] = digit;
    });
    setOtp(newOtp);

    // Focus last filled input or first empty
    const lastFilledIndex = Math.min(pastedData.length, 5);
    inputRefs.current[lastFilledIndex]?.focus();
  };

  const handleVerify = async (e: React.FormEvent) => {
    e.preventDefault();
    const otpString = otp.join('');

    if (otpString.length !== 6) {
      toast.error('Please enter the complete 6-digit OTP');
      return;
    }

    setIsLoading(true);

    // Get stored OTP
    const storedOTP = fromSignup 
      ? sessionStorage.getItem('signupOTP')
      : sessionStorage.getItem('loginOTP');

    setTimeout(() => {
      if (otpString === storedOTP) {
        toast.success('Verification successful!');
        
        if (fromSignup) {
          // Store user data (in real app, send to backend)
          const signupData = JSON.parse(sessionStorage.getItem('signupData') || '{}');
          console.log('User registered:', signupData);
          toast.success('Account created successfully!');
          
          // Clear session storage
          sessionStorage.removeItem('signupOTP');
          sessionStorage.removeItem('signupEmail');
          sessionStorage.removeItem('signupPhone');
          sessionStorage.removeItem('signupData');
          
          navigate('/login');
        } else {
          toast.success('Welcome back!');
          
          // Clear session storage
          sessionStorage.removeItem('loginOTP');
          sessionStorage.removeItem('loginContact');
          sessionStorage.removeItem('loginMethod');
          
          navigate('/');
        }
      } else {
        toast.error('Invalid OTP. Please try again.');
        setOtp(['', '', '', '', '', '']);
        inputRefs.current[0]?.focus();
      }
      setIsLoading(false);
    }, 1500);
  };

  const handleResend = () => {
    if (resendTimer > 0) return;

    const newOTP = Math.floor(100000 + Math.random() * 900000).toString();
    
    if (fromSignup) {
      sessionStorage.setItem('signupOTP', newOTP);
    } else {
      sessionStorage.setItem('loginOTP', newOTP);
    }

    toast.success('New OTP sent!');
    toast.info(`Your new OTP is: ${newOTP} (Demo purposes only)`);
    setResendTimer(30);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-orange-50 p-4">
      <div className="w-full max-w-md">
        {/* Back Button */}
        <button
          onClick={() => navigate(fromSignup ? '/signup' : '/login')}
          className="flex items-center gap-2 text-gray-600 hover:text-[#F97316] transition-colors mb-6"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>Back</span>
        </button>

        <div className="bg-white rounded-2xl shadow-xl p-8">
          {/* Icon */}
          <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <Shield className="w-8 h-8 text-[#F97316]" />
          </div>

          <div className="text-center mb-8">
            <h1 className="text-2xl font-bold text-[#1E3A5F] mb-2 font-['Poppins']">
              Verify Your {contactMethod === 'email' ? 'Email' : 'Phone'}
            </h1>
            <p className="text-gray-500">
              We&apos;ve sent a 6-digit verification code to
            </p>
            <p className="text-[#F97316] font-semibold mt-1">
              {maskedContact}
            </p>
          </div>

          <form onSubmit={handleVerify}>
            {/* OTP Inputs */}
            <div className="flex justify-center gap-2 mb-6">
              {otp.map((digit, index) => (
                <input
                  key={index}
                  ref={(el) => { inputRefs.current[index] = el; }}
                  type="text"
                  maxLength={1}
                  value={digit}
                  onChange={(e) => handleChange(index, e.target.value)}
                  onKeyDown={(e) => handleKeyDown(index, e)}
                  onPaste={handlePaste}
                  className="w-12 h-14 text-center text-2xl font-bold border-2 border-gray-200 rounded-xl
                           focus:border-[#F97316] focus:ring-2 focus:ring-orange-100 outline-none transition-all"
                />
              ))}
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isLoading || otp.join('').length !== 6}
              className="btn-primary-orange w-full disabled:opacity-50"
            >
              {isLoading ? 'Verifying...' : 'Verify'}
            </button>
          </form>

          {/* Resend OTP */}
          <div className="text-center mt-6">
            <p className="text-gray-500 text-sm mb-2">
              Didn&apos;t receive the code?
            </p>
            <button
              onClick={handleResend}
              disabled={resendTimer > 0}
              className="flex items-center gap-2 mx-auto text-[#F97316] font-medium disabled:text-gray-400"
            >
              <RefreshCw className={`w-4 h-4 ${resendTimer > 0 ? '' : 'animate-spin'}`} />
              {resendTimer > 0 ? `Resend in ${resendTimer}s` : 'Resend OTP'}
            </button>
          </div>

          {/* Help Text */}
          <p className="text-center text-xs text-gray-400 mt-6">
            For demo purposes, the OTP is displayed in the notification.
            <br />
            In production, this will be sent via {contactMethod === 'email' ? 'email' : 'SMS'}.
          </p>
        </div>
      </div>
    </div>
  );
}
