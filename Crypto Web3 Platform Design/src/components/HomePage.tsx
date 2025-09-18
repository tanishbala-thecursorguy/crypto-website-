import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { 
  Shield, 
  Zap, 
  TrendingUp, 
  Users, 
  CheckCircle, 
  ArrowRight,
  Star,
  Bitcoin,
  DollarSign
} from 'lucide-react';
import { Button } from './ui/button';
import { Card } from './ui/card';

export function HomePage() {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Mock crypto data
  const cryptoData = [
    { name: 'Bitcoin', symbol: 'BTC', price: '$43,256.89', change: '+2.34%', positive: true },
    { name: 'Ethereum', symbol: 'ETH', price: '$2,641.23', change: '+1.87%', positive: true },
    { name: 'Solana', symbol: 'SOL', price: '$98.45', change: '-0.56%', positive: false },
    { name: 'Cardano', symbol: 'ADA', price: '$0.48', change: '+3.21%', positive: true },
  ];

  const features = [
    {
      icon: Shield,
      title: 'Bank-Grade Security',
      description: 'Military-grade encryption and multi-signature wallets protect your assets 24/7.'
    },
    {
      icon: Zap,
      title: 'Lightning Fast Trading',
      description: 'Execute trades in milliseconds with our advanced matching engine.'
    },
    {
      icon: TrendingUp,
      title: 'Advanced Analytics',
      description: 'Real-time charts, technical indicators, and AI-powered insights.'
    }
  ];

  const steps = [
    {
      number: '01',
      title: 'Create Account',
      description: 'Sign up in under 2 minutes with just your email address.'
    },
    {
      number: '02',
      title: 'Deposit Funds',
      description: 'Fund your account securely with bank transfer or crypto.'
    },
    {
      number: '03',
      title: 'Start Trading',
      description: 'Access 100+ cryptocurrencies and begin your journey.'
    }
  ];

  const benefits = [
    'Zero trading fees for first 30 days',
    '24/7 customer support',
    'Institutional-grade custody',
    'Advanced trading tools',
    'Mobile app available'
  ];

  const testimonials = [
    {
      name: 'Sarah Chen',
      role: 'Crypto Investor',
      avatar: '👩‍💼',
      text: 'CryptoVault has transformed my trading experience. The interface is intuitive and the security is top-notch.'
    },
    {
      name: 'Marcus Rodriguez',
      role: 'Day Trader',
      avatar: '👨‍💻',
      text: 'Lightning-fast execution and professional tools. This platform is exactly what serious traders need.'
    },
    {
      name: 'Emma Thompson',
      role: 'DeFi Enthusiast',
      avatar: '👩‍🔬',
      text: 'The staking rewards and yield farming options here are incredible. Highly recommended!'
    }
  ];

  return (
    <div className="min-h-screen bg-crypto-gradient">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
        <div className="absolute inset-0 bg-hero-gradient"></div>
        
        {/* Animated Background Elements */}
        <div className="absolute inset-0 overflow-hidden">
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-2 h-2 bg-[#2D9CDB]/20 rounded-full"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              animate={{
                y: [0, -100, 0],
                opacity: [0, 1, 0]
              }}
              transition={{
                duration: 3 + Math.random() * 2,
                repeat: Infinity,
                delay: Math.random() * 3
              }}
            />
          ))}
        </div>

        <div className="relative z-10 text-center max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h1 
            className="text-5xl md:text-7xl font-bold text-white mb-6"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            The Future of Finance.
            <br />
            <span className="text-crypto-gradient">Decentralized.</span>
          </motion.h1>

          <motion.p 
            className="text-xl md:text-2xl text-[#B0B0B0] mb-8 max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            Trade, stake, and grow your assets with institutional-grade security 
            and lightning-fast execution on the world's most trusted platform.
          </motion.p>

          <motion.div 
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            <Button className="bg-gradient-to-r from-[#2D9CDB] to-[#9B51E0] hover:from-[#9B51E0] hover:to-[#2D9CDB] text-white text-lg px-8 py-3 glow-blue hover:glow-purple transition-all duration-300 group">
              Start Trading
              <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button variant="outline" className="border-[#2D9CDB] text-[#2D9CDB] hover:bg-[#2D9CDB] hover:text-white text-lg px-8 py-3 transition-all duration-300">
              Learn More
            </Button>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div 
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <div className="w-6 h-10 border-2 border-[#2D9CDB] rounded-full flex justify-center">
            <div className="w-1 h-3 bg-[#2D9CDB] rounded-full mt-2"></div>
          </div>
        </motion.div>
      </section>

      {/* Market Stats Ticker */}
      <section className="bg-black/50 backdrop-blur-md py-4 border-y border-[#2D9CDB]/20">
        <div className="overflow-hidden">
          <motion.div 
            className="flex space-x-12 whitespace-nowrap"
            animate={{ x: [-100, -2000] }}
            transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
          >
            {[...cryptoData, ...cryptoData, ...cryptoData].map((crypto, index) => (
              <div key={index} className="flex items-center space-x-4 text-white">
                <Bitcoin className="h-6 w-6 text-[#F7931A]" />
                <span className="font-medium">{crypto.symbol}</span>
                <span className="text-[#B0B0B0]">{crypto.price}</span>
                <span className={crypto.positive ? 'text-green-400' : 'text-red-400'}>
                  {crypto.change}
                </span>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Platform Features */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Platform <span className="text-crypto-gradient">Features</span>
            </h2>
            <p className="text-xl text-[#B0B0B0] max-w-3xl mx-auto">
              Built for traders, by traders. Experience the most advanced crypto platform.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                viewport={{ once: true }}
                whileHover={{ y: -10 }}
                className="group"
              >
                <Card className="p-8 bg-[#1A1F3A]/50 border-[#2D9CDB]/20 backdrop-blur-md hover:border-[#2D9CDB]/50 transition-all duration-300 group-hover:glow-blue">
                  <feature.icon className="h-12 w-12 text-[#2D9CDB] mb-6 group-hover:text-[#9B51E0] transition-colors duration-300" />
                  <h3 className="text-2xl font-bold text-white mb-4">{feature.title}</h3>
                  <p className="text-[#B0B0B0] leading-relaxed">{feature.description}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-[#0B0F2A]/80">
        <div className="max-w-6xl mx-auto">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              How It <span className="text-crypto-gradient">Works</span>
            </h2>
            <p className="text-xl text-[#B0B0B0] max-w-3xl mx-auto">
              Get started in three simple steps and join millions of traders worldwide.
            </p>
          </motion.div>

          <div className="space-y-12 max-w-4xl mx-auto">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                className="flex items-center gap-8"
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                viewport={{ once: true }}
              >
                <div className="flex-shrink-0">
                  <div className="w-20 h-20 rounded-full bg-gradient-to-r from-[#2D9CDB] to-[#9B51E0] flex items-center justify-center text-2xl font-bold text-white glow-blue">
                    {step.number}
                  </div>
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl font-bold text-white mb-2">{step.title}</h3>
                  <p className="text-[#B0B0B0] text-lg">{step.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
                Why Choose <span className="text-crypto-gradient">CryptoVault</span>
              </h2>
              <p className="text-xl text-[#B0B0B0] mb-8">
                Join the revolution in decentralized finance with our cutting-edge platform.
              </p>
              
              <div className="space-y-4 mb-8">
                {benefits.map((benefit, index) => (
                  <motion.div
                    key={index}
                    className="flex items-center gap-3"
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    viewport={{ once: true }}
                  >
                    <CheckCircle className="h-6 w-6 text-[#2D9CDB] flex-shrink-0" />
                    <span className="text-white">{benefit}</span>
                  </motion.div>
                ))}
              </div>
              
              <Button className="bg-gradient-to-r from-[#2D9CDB] to-[#9B51E0] text-white px-8 py-3 text-lg glow-blue hover:glow-purple transition-all duration-300">
                Get Started Now
              </Button>
            </motion.div>

            <motion.div
              className="relative"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <div className="relative w-full h-96 bg-gradient-to-br from-[#2D9CDB]/20 to-[#9B51E0]/20 rounded-2xl border border-[#2D9CDB]/30 backdrop-blur-md overflow-hidden">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-32 h-32 border-4 border-[#2D9CDB] rounded-full animate-pulse-glow flex items-center justify-center">
                    <DollarSign className="h-16 w-16 text-[#2D9CDB]" />
                  </div>
                </div>
                
                {/* Floating elements */}
                {[...Array(6)].map((_, i) => (
                  <motion.div
                    key={i}
                    className="absolute w-4 h-4 bg-[#9B51E0] rounded-full"
                    style={{
                      left: `${20 + Math.random() * 60}%`,
                      top: `${20 + Math.random() * 60}%`,
                    }}
                    animate={{
                      scale: [1, 1.5, 1],
                      opacity: [0.5, 1, 0.5]
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      delay: i * 0.3
                    }}
                  />
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-[#0B0F2A]/80">
        <div className="max-w-6xl mx-auto">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              What Our <span className="text-crypto-gradient">Community</span> Says
            </h2>
            <p className="text-xl text-[#B0B0B0] max-w-3xl mx-auto">
              Join thousands of satisfied traders who trust CryptoVault with their investments.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                viewport={{ once: true }}
                whileHover={{ y: -10 }}
                className="group"
              >
                <Card className="p-8 bg-[#1A1F3A]/50 border-[#2D9CDB]/20 backdrop-blur-md hover:border-[#9B51E0]/50 transition-all duration-300 group-hover:glow-purple">
                  <div className="flex items-center gap-1 mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-5 w-5 fill-[#2D9CDB] text-[#2D9CDB]" />
                    ))}
                  </div>
                  <p className="text-[#B0B0B0] mb-6 italic">"{testimonial.text}"</p>
                  <div className="flex items-center gap-3">
                    <div className="text-3xl">{testimonial.avatar}</div>
                    <div>
                      <p className="font-bold text-white">{testimonial.name}</p>
                      <p className="text-[#B0B0B0] text-sm">{testimonial.role}</p>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <motion.div 
          className="max-w-4xl mx-auto text-center"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <div className="bg-gradient-to-r from-[#2D9CDB]/20 to-[#9B51E0]/20 rounded-3xl p-12 border border-[#2D9CDB]/30 backdrop-blur-md">
            <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">
              Join the Revolution in <span className="text-crypto-gradient">Web3</span>
            </h2>
            <p className="text-xl text-[#B0B0B0] mb-8 max-w-2xl mx-auto">
              Don't miss out on the future of finance. Start your crypto journey today 
              with the most trusted platform in the industry.
            </p>
            <Button className="bg-gradient-to-r from-[#2D9CDB] to-[#9B51E0] hover:from-[#9B51E0] hover:to-[#2D9CDB] text-white text-xl px-12 py-4 glow-blue hover:glow-purple transition-all duration-300 group">
              Get Started Now
              <ArrowRight className="ml-2 h-6 w-6 group-hover:translate-x-2 transition-transform" />
            </Button>
          </div>
        </motion.div>
      </section>
    </div>
  );
}