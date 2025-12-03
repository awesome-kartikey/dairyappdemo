import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useData } from '../context/DataContext';
import { Milk, ArrowRight, Loader2, Phone } from 'lucide-react';

const Login: React.FC = () => {
  const navigate = useNavigate();
  const { login, verifyOtp } = useData();

  const [step, setStep] = useState<'PHONE' | 'OTP'>('PHONE');
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSendOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    if (phone.length < 10) {
      setError('Please enter a valid mobile number');
      return;
    }
    setError('');
    setIsLoading(true);
    
    await login(phone);
    
    setIsLoading(false);
    setStep('OTP');
  };

  const handleVerify = async (e: React.FormEvent) => {
    e.preventDefault();
    if (otp.length !== 4) {
        setError('Please enter the 4-digit OTP (Try 1234)');
        return;
    }
    setError('');
    setIsLoading(true);

    const success = await verifyOtp(otp);
    
    setIsLoading(false);
    if (success) {
        navigate('/setup');
    } else {
        setError('Invalid OTP. Please try "1234"');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-600 to-blue-800 flex flex-col justify-center items-center p-6 text-white">
      <div className="w-full max-w-sm">
        {/* Logo Section */}
        <div className="flex flex-col items-center mb-10">
            <div className="bg-white p-4 rounded-2xl shadow-xl mb-4">
                <Milk className="w-10 h-10 text-blue-600" />
            </div>
            <h1 className="text-3xl font-bold tracking-tight">Dairy Manager</h1>
            <p className="text-blue-100 opacity-80 mt-1">Manage your milk business easily</p>
        </div>

        {/* Form Card */}
        <div className="bg-white rounded-3xl p-8 text-slate-800 shadow-2xl">
            {step === 'PHONE' ? (
                <form onSubmit={handleSendOtp} className="space-y-6">
                    <div className="text-center">
                        <h2 className="text-xl font-bold text-slate-900">Welcome Back</h2>
                        <p className="text-sm text-slate-500 mt-1">Enter your mobile number to login</p>
                    </div>

                    <div className="space-y-2">
                        <label className="text-xs font-bold text-slate-500 uppercase tracking-wider ml-1">Mobile Number</label>
                        <div className="relative">
                            <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
                            <input 
                                type="tel" 
                                value={phone} 
                                onChange={(e) => setPhone(e.target.value)}
                                placeholder="98765 43210"
                                className="w-full pl-12 pr-4 py-4 bg-slate-50 border-2 border-slate-100 rounded-xl font-bold text-lg focus:outline-none focus:border-blue-500 focus:bg-white transition-all placeholder:font-normal placeholder:text-slate-300"
                                autoFocus
                            />
                        </div>
                    </div>

                    {error && <p className="text-red-500 text-sm text-center bg-red-50 py-2 rounded-lg">{error}</p>}

                    <button 
                        type="submit" 
                        disabled={isLoading}
                        className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-xl shadow-lg shadow-blue-200 transition-all flex items-center justify-center gap-2 active:scale-[0.98]"
                    >
                        {isLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : <>Get OTP <ArrowRight className="w-5 h-5" /></>}
                    </button>
                </form>
            ) : (
                <form onSubmit={handleVerify} className="space-y-6">
                    <div className="text-center">
                        <h2 className="text-xl font-bold text-slate-900">Verify OTP</h2>
                        <p className="text-sm text-slate-500 mt-1">Sent to +91 {phone}</p>
                    </div>

                    <div className="space-y-2">
                        <label className="text-xs font-bold text-slate-500 uppercase tracking-wider ml-1">Enter OTP</label>
                        <input 
                            type="text" 
                            maxLength={4}
                            value={otp} 
                            onChange={(e) => setOtp(e.target.value)}
                            placeholder="• • • •"
                            className="w-full text-center py-4 bg-slate-50 border-2 border-slate-100 rounded-xl font-bold text-3xl tracking-[1rem] focus:outline-none focus:border-blue-500 focus:bg-white transition-all placeholder:tracking-normal placeholder:text-slate-300"
                            autoFocus
                        />
                        <p className="text-xs text-center text-slate-400">Use default OTP: 1234</p>
                    </div>

                    {error && <p className="text-red-500 text-sm text-center bg-red-50 py-2 rounded-lg">{error}</p>}

                    <button 
                        type="submit" 
                        disabled={isLoading}
                        className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-xl shadow-lg shadow-blue-200 transition-all flex items-center justify-center gap-2 active:scale-[0.98]"
                    >
                        {isLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : <span>Verify & Continue</span>}
                    </button>
                    
                    <button 
                        type="button" 
                        onClick={() => { setStep('PHONE'); setOtp(''); setError(''); }}
                        className="w-full text-slate-500 text-sm font-semibold py-2"
                    >
                        Change Number
                    </button>
                </form>
            )}
        </div>
        
        <p className="mt-8 text-center text-blue-200 text-xs">
            By continuing, you agree to our Terms of Service <br/> & Privacy Policy
        </p>
      </div>
    </div>
  );
};

export default Login;