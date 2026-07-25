import { useState } from 'react';
import { supabase } from '@/lib/supabase';
import { useNavigate } from 'react-router-dom';
import bgImg from '@/assets/images/b5e0746072b2bd6fdaafed3dc1fec4a2.jpg';
import logoImg from '@/assets/images/185c0a84df60aad48bf15df9186c48f4.jpg';

export const LoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [isSignUp, setIsSignUp] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    if (isSignUp && password !== confirmPassword) {
      setError('两次输入的密码不一致');
      setLoading(false);
      return;
    }

    try {
      if (isSignUp) {
        const { error: signUpError } = await supabase.auth.signUp({
          email,
          password,
        });
        if (signUpError) {
          setError(signUpError.message);
        } else {
          alert('注册成功！请检查邮箱验证');
          setIsSignUp(false);
        }
      } else {
        const { error: loginError } = await supabase.auth.signInWithPassword({
          email,
          password,
        });
        if (loginError) {
          setError(loginError.message);
        } else {
          navigate('/');
        }
      }
    } catch (err) {
      setError('发生错误，请稍后重试');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden">
      <div className="fixed inset-0 z-0">
        <img 
          src={bgImg} 
          alt="Background" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-sky-50/90 via-white/70 to-sky-100/90" />
      </div>
      <div className="relative z-10 bg-white/90 backdrop-blur-md rounded-2xl shadow-2xl w-full max-w-md border border-white/50">
        <div className="p-8">
          <div className="text-center mb-8">
            <div className="w-20 h-20 rounded-2xl overflow-hidden shadow-lg border-4 border-white mx-auto mb-4">
              <img 
                src={logoImg} 
                alt="Logo" 
                className="w-full h-full object-cover"
              />
            </div>
            <h1 className="text-2xl font-bold text-gray-800">考研助手</h1>
            <p className="text-gray-500 mt-2">登录后同步你的学习数据</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm text-gray-500 mb-2">邮箱</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="input w-full"
                placeholder="请输入邮箱"
                required
              />
            </div>

            <div>
              <label className="block text-sm text-gray-500 mb-2">密码</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="input w-full"
                placeholder="请输入密码"
                required
              />
            </div>

            {isSignUp && (
              <div>
                <label className="block text-sm text-gray-500 mb-2">确认密码</label>
                <input
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="input w-full"
                  placeholder="请再次输入密码"
                  required
                />
              </div>
            )}

            {error && (
              <p className="text-red-500 text-sm text-center">{error}</p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="btn btn-primary w-full"
            >
              {loading ? '加载中...' : (isSignUp ? '注册' : '登录')}
            </button>
          </form>

          <div className="mt-6 text-center">
            <button
              onClick={() => setIsSignUp(!isSignUp)}
              className="text-accent hover:text-accent/80 transition-colors"
            >
              {isSignUp ? '已有账号？去登录' : '还没有账号？立即注册'}
            </button>
          </div>

          <div className="mt-8 pt-6 border-t border-sky-100">
            <p className="text-xs text-gray-400 text-center">
              登录即表示同意我们的服务条款和隐私政策
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
