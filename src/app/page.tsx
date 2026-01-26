'use client';

import { useAuth } from '@/contexts/AuthContext';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  Book, 
  Route, 
  File, 
  Circle, 
  BarChart, 
  Bolt, 
  Upload,
  ChevronRight,
  Star,
  Lightbulb,
  TrendingUp,
  Award,
  Github,
  Twitter,
  Linkedin,
  Mail
} from 'lucide-react';

const features = [
  {
    icon: Route,
    title: 'AI Learning Paths',
    description: 'Generate personalized learning roadmaps tailored to your topic with AI-powered module breakdown.',
    gradient: 'from-blue-500 to-cyan-500'
  },
  {
    icon: File,
    title: 'Smart Summaries',
    description: 'Get concise, comprehensive summaries for each module powered by Gemini AI.',
    gradient: 'from-purple-500 to-pink-500'
  },
  {
    icon: Circle,
    title: 'Practice Questions',
    description: 'Test your knowledge with AI-generated practice questions and instant feedback.',
    gradient: 'from-orange-500 to-red-500'
  },
  {
    icon: BarChart,
    title: 'Analytics Dashboard',
    description: 'Track your progress with detailed analytics and performance insights.',
    gradient: 'from-green-500 to-emerald-500'
  },
  {
    icon: Bolt,
    title: 'Adaptive Learning',
    description: 'Difficulty automatically adjusts based on your performance for optimal learning.',
    gradient: 'from-yellow-500 to-orange-500'
  },
  {
    icon: Upload,
    title: 'Upload Materials',
    description: 'Upload your study materials and get AI-generated learning paths automatically.',
    gradient: 'from-indigo-500 to-purple-500'
  }
];

const stats = [
  { icon: Lightbulb, value: 'AI-Powered', label: 'Smart Learning' },
  { icon: TrendingUp, value: '40%+', label: 'Efficiency Boost' },
  { icon: Award, value: '85%+', label: 'Accuracy Rate' },
];

export default function HomePage() {
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (user && !loading) {
      router.push('/dashboard');
    }
  }, [user, loading, router]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-900 dark:to-gray-800 flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="flex flex-col items-center gap-4"
        >
          <div className="w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin" />
          <p className="text-xl text-gray-600 dark:text-gray-300">Loading...</p>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background page-transition">
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-32">
        <div className="absolute inset-0 bg-gradient-mesh opacity-60" />
        <div className="absolute inset-0 bg-grid-pattern opacity-10" />

        {/* Animated floating elements */}
        <motion.div
          className="absolute top-20 left-10 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.2, 1],
            x: [0, 50, 0],
            y: [0, -30, 0],
          }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute bottom-20 right-10 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.3, 1],
            x: [0, -50, 0],
            y: [0, 40, 0],
          }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        />
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-24 lg:pt-32 lg:pb-32">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full glass border border-blue-500/20 mb-8 shadow-lg shadow-blue-500/10"
            >
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
              >
                <Star className="w-5 h-5 text-blue-400" />
              </motion.div>
              <span className="text-sm font-semibold text-blue-300">AI-Powered Learning Platform</span>
            </motion.div>

            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight">
              Welcome to{' '}
              <motion.span
                className="inline-block gradient-text animate-gradient"
                animate={{ backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'] }}
                transition={{ duration: 5, repeat: Infinity }}
              >
                IntelliSphere
              </motion.span>
            </h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="text-xl md:text-2xl text-gray-300 mb-10 max-w-3xl mx-auto leading-relaxed"
            >
              Your AI-powered study companion that creates personalized learning paths,
              generates summaries, and provides practice questions tailored to your needs.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="flex flex-col sm:flex-row gap-4 justify-center items-center"
            >
              <motion.div
                whileHover={{ scale: 1.05, boxShadow: '0 20px 60px rgba(59, 130, 246, 0.5)' }}
                whileTap={{ scale: 0.98 }}
              >
                <Link
                  href="/signup"
                  className="group px-8 py-4 bg-gradient-to-r from-blue-500 via-purple-500 to-indigo-600 text-white rounded-2xl font-bold text-lg shadow-2xl shadow-blue-500/30 flex items-center gap-2 relative overflow-hidden"
                >
                  <span className="relative z-10">Get Started Free</span>
                  <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform relative z-10" />
                  <div className="absolute inset-0 bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-700 opacity-0 group-hover:opacity-100 transition-opacity" />
                </Link>
              </motion.div>
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
              >
                <Link
                  href="/login"
                  className="px-8 py-4 glass-strong text-gray-200 rounded-2xl hover:bg-white/10 transition-all font-semibold text-lg shadow-xl border border-white/10"
                >
                  Sign In
                </Link>
              </motion.div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-3xl mx-auto"
            >
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.7 + index * 0.1 }}
                  whileHover={{ y: -5 }}
                  className="flex flex-col items-center gap-2 p-6 rounded-2xl glass hover:glass-strong transition-all cursor-pointer group"
                >
                  <motion.div
                    className="p-3 rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 shadow-lg shadow-blue-500/30 group-hover:shadow-blue-500/50 transition-shadow"
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.6 }}
                  >
                    <stat.icon className="w-6 h-6 text-white" />
                  </motion.div>
                  <div className="text-3xl font-bold gradient-text">{stat.value}</div>
                  <div className="text-sm text-gray-400 font-medium">{stat.label}</div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-background via-background-secondary/50 to-background" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="inline-block px-4 py-2 rounded-full glass border border-purple-500/20 mb-6"
            >
              <span className="text-sm font-semibold text-purple-400">Features</span>
            </motion.div>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Powerful Features to <span className="gradient-text">Boost Your Learning</span>
            </h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              Everything you need to accelerate your learning journey with AI-powered tools
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -8, scale: 1.02 }}
                className="group relative"
              >
                <div className="absolute inset-0 bg-gradient-to-br opacity-0 group-hover:opacity-10 rounded-2xl transition-opacity" style={{ background: `linear-gradient(135deg, ${feature.gradient.split(' ')[1]}, ${feature.gradient.split(' ')[3]})` }} />
                <div className="relative h-full glass-strong rounded-2xl p-8 shadow-xl hover:shadow-2xl transition-all duration-300 border border-white/5 group-hover:border-blue-500/30 overflow-hidden">
                  <motion.div
                    className={`inline-flex p-4 rounded-xl bg-gradient-to-br ${feature.gradient} mb-5 shadow-lg`}
                    whileHover={{ scale: 1.15, rotate: 5 }}
                    transition={{ type: "spring", stiffness: 400 }}
                  >
                    <feature.icon className="w-6 h-6 text-white" />
                  </motion.div>
                  <h3 className="text-xl font-bold text-white mb-3 group-hover:text-blue-300 transition-colors">
                    {feature.title}
                  </h3>
                  <p className="text-gray-400 leading-relaxed group-hover:text-gray-300 transition-colors">
                    {feature.description}
                  </p>

                  {/* Hover glow effect */}
                  <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r opacity-0 group-hover:opacity-100 transition-opacity" style={{ background: `linear-gradient(90deg, ${feature.gradient.split(' ')[1]}, ${feature.gradient.split(' ')[3]})` }} />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 relative">
        <div className="absolute inset-0 bg-gradient-mesh opacity-40" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative overflow-hidden animated-gradient rounded-3xl p-12 md:p-16 text-center shadow-2xl border border-white/10"
          >
            <div className="absolute inset-0 bg-grid-white opacity-5" />

            {/* Animated gradient orbs */}
            <motion.div
              className="absolute top-10 right-10 w-40 h-40 bg-blue-500/30 rounded-full blur-3xl"
              animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
              transition={{ duration: 4, repeat: Infinity }}
            />
            <motion.div
              className="absolute bottom-10 left-10 w-40 h-40 bg-purple-500/30 rounded-full blur-3xl"
              animate={{ scale: [1, 1.3, 1], opacity: [0.3, 0.6, 0.3] }}
              transition={{ duration: 5, repeat: Infinity }}
            />

            <div className="relative z-10">
              <motion.div
                animate={{ rotate: [0, 10, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity }}
                className="inline-block"
              >
                <Book className="w-20 h-20 text-white mx-auto mb-6 drop-shadow-lg" />
              </motion.div>
              <h2 className="text-3xl md:text-5xl font-bold mb-6 text-white">
                Ready to <span className="gradient-text-secondary">Transform</span> Your Learning?
              </h2>
              <p className="text-xl mb-10 text-gray-300 max-w-2xl mx-auto">
                Join thousands of students using IntelliSphere to accelerate their learning journey with AI-powered education.
              </p>
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
              >
                <Link
                  href="/signup"
                  className="inline-flex items-center gap-2 px-10 py-5 bg-white text-blue-600 rounded-2xl hover:bg-gray-50 transition-all font-bold text-lg shadow-2xl group"
                >
                  Start Learning Now
                  <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Link>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-background-secondary border-t border-white/5 relative">
        <div className="absolute inset-0 bg-gradient-to-t from-background-tertiary/50 to-transparent" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-xl flex items-center justify-center">
                  <Book className="w-6 h-6 text-white" />
                </div>
                <span className="text-2xl font-bold gradient-text">IntelliSphere</span>
              </div>
              <p className="text-gray-400 mb-4 max-w-md">
                Your AI-powered study companion for personalized learning paths, smart summaries, and adaptive practice questions.
              </p>
              <div className="flex gap-4">
                <motion.a
                  whileHover={{ scale: 1.1, y: -2 }}
                  href="#"
                  className="p-2.5 rounded-xl glass hover:glass-strong text-gray-400 hover:text-blue-400 transition-all"
                >
                  <Github className="w-5 h-5" />
                </motion.a>
                <motion.a
                  whileHover={{ scale: 1.1, y: -2 }}
                  href="#"
                  className="p-2.5 rounded-xl glass hover:glass-strong text-gray-400 hover:text-blue-400 transition-all"
                >
                  <Twitter className="w-5 h-5" />
                </motion.a>
                <motion.a
                  whileHover={{ scale: 1.1, y: -2 }}
                  href="#"
                  className="p-2.5 rounded-xl glass hover:glass-strong text-gray-400 hover:text-blue-400 transition-all"
                >
                  <Linkedin className="w-5 h-5" />
                </motion.a>
                <motion.a
                  whileHover={{ scale: 1.1, y: -2 }}
                  href="#"
                  className="p-2.5 rounded-xl glass hover:glass-strong text-gray-400 hover:text-blue-400 transition-all"
                >
                  <Mail className="w-5 h-5" />
                </motion.a>
              </div>
            </div>

            <div>
              <h3 className="font-semibold text-white mb-4">Product</h3>
              <ul className="space-y-2">
                <li><Link href="/dashboard" className="text-gray-400 hover:text-blue-400 transition-colors">Dashboard</Link></li>
                <li><Link href="/my-paths" className="text-gray-400 hover:text-blue-400 transition-colors">Learning Paths</Link></li>
                <li><Link href="/progress" className="text-gray-400 hover:text-blue-400 transition-colors">Progress</Link></li>
                <li><Link href="/about" className="text-gray-400 hover:text-blue-400 transition-colors">About</Link></li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold text-white mb-4">Company</h3>
              <ul className="space-y-2">
                <li><a href="#" className="text-gray-400 hover:text-blue-400 transition-colors">About Us</a></li>
                <li><a href="#" className="text-gray-400 hover:text-blue-400 transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="text-gray-400 hover:text-blue-400 transition-colors">Terms of Service</a></li>
                <li><a href="#" className="text-gray-400 hover:text-blue-400 transition-colors">Contact</a></li>
              </ul>
            </div>
          </div>

          <div className="border-t border-white/10 pt-8 text-center">
            <p className="text-gray-500 text-sm">
              © 2025 <span className="text-blue-400 font-semibold">IntelliSphere</span>. All rights reserved. Phase 4: Adaptive Learning & Analytics
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
