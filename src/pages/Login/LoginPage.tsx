import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';

const loginSchema = z.object({
  userId: z.string().min(1, 'User ID is required'),
  password: z.string().min(1, 'Password is required'),
});

type LoginForm = z.infer<typeof loginSchema>;

const LoginPage: React.FC = () => {
  const navigate = useNavigate();
  const [lang, setLang] = useState<'en' | 'km'>('en');
  const [isLoading, setIsLoading] = useState(false);

  const { register, handleSubmit, formState: { errors } } = useForm<LoginForm>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = async (data: LoginForm) => {
    setIsLoading(true);
    // Simulate login — replace with real authApi.login() call
    await new Promise(r => setTimeout(r, 800));
    localStorage.setItem('gdt_token', 'mock-jwt-token-' + data.userId);
    localStorage.setItem('gdt_user', JSON.stringify({ id: data.userId, name: data.userId }));
    setIsLoading(false);
    navigate('/dashboard');
  };

  return (
    <div className="min-h-screen bg-gdt-navy-dark flex flex-col">
      {/* Top accent bar */}
      <div className="h-1 bg-gdt-gold w-full" />

      {/* Centered login card */}
      <div className="flex-1 flex items-center justify-center p-6">
        <div className="bg-white rounded-2xl shadow-2xl w-full max-w-[420px] overflow-hidden">
          {/* Header strip */}
          <div className="bg-gdt-navy px-8 py-6 flex flex-col items-center">
            <div className="w-16 h-16 bg-gdt-gold rounded-full flex items-center justify-center mb-3">
              <span className="text-gdt-navy font-bold text-2xl">GDT</span>
            </div>
            <h1 className="text-white text-xl font-semibold">GDT Tax Prefilling System</h1>
            <p className="text-gdt-blue text-xs mt-1">General Department of Taxation — Cambodia</p>
          </div>

          {/* Form */}
          <div className="px-8 py-8">
            <h2 className="text-gdt-navy text-lg font-semibold mb-6 text-center">Sign In</h2>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              {/* User ID */}
              <div>
                <label className="block text-xs font-medium text-gdt-muted mb-1.5">
                  User ID
                </label>
                <input
                  {...register('userId')}
                  type="text"
                  placeholder="Enter your User ID"
                  className={`
                    w-full h-10 px-3 border rounded-lg text-sm
                    focus:outline-none focus:ring-2 focus:ring-gdt-blue/40
                    ${errors.userId ? 'border-gdt-red' : 'border-gdt-border'}
                  `}
                />
                {errors.userId && (
                  <p className="text-gdt-red text-xs mt-1">{errors.userId.message}</p>
                )}
              </div>

              {/* Password */}
              <div>
                <label className="block text-xs font-medium text-gdt-muted mb-1.5">
                  Password
                </label>
                <input
                  {...register('password')}
                  type="password"
                  placeholder="Enter your password"
                  className={`
                    w-full h-10 px-3 border rounded-lg text-sm
                    focus:outline-none focus:ring-2 focus:ring-gdt-blue/40
                    ${errors.password ? 'border-gdt-red' : 'border-gdt-border'}
                  `}
                />
                {errors.password && (
                  <p className="text-gdt-red text-xs mt-1">{errors.password.message}</p>
                )}
              </div>

              {/* Language + Login button row */}
              <div className="flex items-center gap-3 pt-2">
                {/* Language selector */}
                <div className="flex border border-gdt-border rounded-lg overflow-hidden">
                  {(['en', 'km'] as const).map(l => (
                    <button
                      key={l}
                      type="button"
                      onClick={() => setLang(l)}
                      className={`
                        px-3 py-1.5 text-xs font-medium transition-colors
                        ${lang === l ? 'bg-gdt-navy text-white' : 'bg-white text-gdt-muted hover:bg-gray-50'}
                      `}
                    >
                      {l === 'en' ? 'EN' : 'ខ្មែរ'}
                    </button>
                  ))}
                </div>

                {/* Login button */}
                <button
                  type="submit"
                  disabled={isLoading}
                  className="flex-1 h-10 bg-gdt-navy text-white text-sm font-semibold rounded-lg
                             hover:bg-gdt-navy/90 transition-colors disabled:opacity-60"
                >
                  {isLoading ? 'Signing in...' : 'Login'}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="text-center pb-4 text-xs text-gdt-blue/60">
        Version 1.0.0 — {new Date().getFullYear()} General Department of Taxation
      </div>
    </div>
  );
};

export default LoginPage;
