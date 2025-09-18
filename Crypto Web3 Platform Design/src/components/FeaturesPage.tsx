import { motion } from 'motion/react';
import { 
  Shield, 
  Zap, 
  TrendingUp, 
  Users, 
  Smartphone, 
  Globe, 
  Lock, 
  BarChart3,
  Coins,
  CreditCard,
  Headphones,
  Award
} from 'lucide-react';
import { Card } from './ui/card';
import { Button } from './ui/button';

export function FeaturesPage() {
  const mainFeatures = [
    {
      icon: Shield,
      title: 'Military-Grade Security',
      description: 'Your assets are protected by industry-leading security measures including cold storage, multi-signature wallets, and advanced encryption.',
      benefits: [
        '95% of funds stored offline',
        'Multi-signature protection',
        'Insurance coverage up to $250M',
        'Regular security audits'
      ]
    },
    {
      icon: Zap,
      title: 'Lightning-Fast Trading',
      description: 'Execute trades in milliseconds with our high-performance matching engine built for institutional-grade speed and reliability.',
      benefits: [
        'Sub-millisecond execution',
        '99.99% uptime guarantee',
        'Advanced order types',
        'Real-time market data'
      ]
    },
    {
      icon: TrendingUp,
      title: 'Advanced Analytics',
      description: 'Professional trading tools with real-time charts, technical indicators, and AI-powered market insights for informed decision making.',
      benefits: [
        '200+ technical indicators',
        'AI market predictions',
        'Custom chart layouts',
        'Portfolio analytics'
      ]
    }
  ];

  const additionalFeatures = [
    {
      icon: Smartphone,
      title: 'Mobile Trading',
      description: 'Trade on-the-go with our award-winning mobile app'
    },
    {
      icon: Globe,
      title: 'Global Access',
      description: 'Available in 100+ countries with local support'
    },
    {
      icon: Lock,
      title: '2FA Security',
      description: 'Advanced two-factor authentication protection'
    },
    {
      icon: BarChart3,
      title: 'Portfolio Manager',
      description: 'Track and manage your complete crypto portfolio'
    },
    {
      icon: Coins,
      title: 'Staking Rewards',
      description: 'Earn up to 12% APY on supported cryptocurrencies'
    },
    {
      icon: CreditCard,
      title: 'Fiat On-Ramp',
      description: 'Buy crypto instantly with credit card or bank transfer'
    },
    {
      icon: Headphones,
      title: '24/7 Support',
      description: 'Round-the-clock customer support in multiple languages'
    },
    {
      icon: Award,
      title: 'Institutional Grade',
      description: 'Built for both retail and institutional investors'
    }
  ];

  const tradingTools = [
    {
      name: 'Spot Trading',
      description: 'Buy and sell cryptocurrencies at market prices with advanced order types.',
      image: '📊'
    },
    {
      name: 'Futures Trading',
      description: 'Trade crypto futures with up to 100x leverage and advanced risk management.',
      image: '📈'
    },
    {
      name: 'Options Trading',
      description: 'Sophisticated options strategies for experienced traders.',
      image: '⚡'
    },
    {
      name: 'DeFi Integration',
      description: 'Access decentralized finance protocols directly from our platform.',
      image: '🌐'
    }
  ];

  return (
    <div className="min-h-screen bg-crypto-gradient pt-16">
      {/* Hero Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto text-center">
          <motion.h1 
            className="text-5xl md:text-6xl font-bold text-white mb-6"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            Platform <span className="text-crypto-gradient">Features</span>
          </motion.h1>
          <motion.p 
            className="text-xl text-[#B0B0B0] max-w-3xl mx-auto mb-12"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Discover why millions of traders choose CryptoVault for their digital asset needs. 
            Our comprehensive platform offers everything you need to succeed in crypto.
          </motion.p>
        </div>
      </section>

      {/* Main Features */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="space-y-20">
            {mainFeatures.map((feature, index) => (
              <motion.div
                key={index}
                className={`flex flex-col ${index % 2 === 1 ? 'lg:flex-row-reverse' : 'lg:flex-row'} items-center gap-12`}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
              >
                <div className="flex-1">
                  <Card className="p-8 bg-gradient-to-br from-[#2D9CDB]/20 to-[#9B51E0]/20 border-[#2D9CDB]/30 backdrop-blur-md">
                    <feature.icon className="h-16 w-16 text-[#2D9CDB] mb-6" />
                    <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">{feature.title}</h2>
                    <p className="text-[#B0B0B0] text-lg mb-8 leading-relaxed">{feature.description}</p>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {feature.benefits.map((benefit, benefitIndex) => (
                        <div key={benefitIndex} className="flex items-center gap-3">
                          <div className="w-2 h-2 bg-[#2D9CDB] rounded-full"></div>
                          <span className="text-white">{benefit}</span>
                        </div>
                      ))}
                    </div>
                  </Card>
                </div>

                <div className="flex-1">
                  <div className="relative w-full h-80 bg-gradient-to-br from-[#1A1F3A]/80 to-[#2A1B3D]/80 rounded-2xl border border-[#2D9CDB]/30 backdrop-blur-md overflow-hidden">
                    <div className="absolute inset-0 flex items-center justify-center">
                      <motion.div
                        className="w-32 h-32 border-4 border-[#2D9CDB] rounded-full flex items-center justify-center"
                        animate={{ rotate: 360 }}
                        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                      >
                        <feature.icon className="h-16 w-16 text-[#2D9CDB]" />
                      </motion.div>
                    </div>
                    
                    {/* Animated background elements */}
                    {[...Array(8)].map((_, i) => (
                      <motion.div
                        key={i}
                        className="absolute w-3 h-3 bg-[#9B51E0]/50 rounded-full"
                        style={{
                          left: `${20 + Math.random() * 60}%`,
                          top: `${20 + Math.random() * 60}%`,
                        }}
                        animate={{
                          scale: [1, 2, 1],
                          opacity: [0.3, 1, 0.3]
                        }}
                        transition={{
                          duration: 3,
                          repeat: Infinity,
                          delay: i * 0.5
                        }}
                      />
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Additional Features Grid */}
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
              Additional <span className="text-crypto-gradient">Features</span>
            </h2>
            <p className="text-xl text-[#B0B0B0] max-w-3xl mx-auto">
              Everything you need for a complete crypto trading experience.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {additionalFeatures.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -10 }}
                className="group"
              >
                <Card className="p-6 bg-[#1A1F3A]/50 border-[#2D9CDB]/20 backdrop-blur-md hover:border-[#2D9CDB]/50 transition-all duration-300 group-hover:glow-blue text-center h-full">
                  <feature.icon className="h-12 w-12 text-[#2D9CDB] mb-4 mx-auto group-hover:text-[#9B51E0] transition-colors duration-300" />
                  <h3 className="text-lg font-bold text-white mb-3">{feature.title}</h3>
                  <p className="text-[#B0B0B0] text-sm leading-relaxed">{feature.description}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Trading Tools */}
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
              Trading <span className="text-crypto-gradient">Tools</span>
            </h2>
            <p className="text-xl text-[#B0B0B0] max-w-3xl mx-auto">
              Professional-grade tools for every type of trader, from beginner to expert.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">
            {tradingTools.map((tool, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.02 }}
                className="group"
              >
                <Card className="p-8 bg-gradient-to-br from-[#1A1F3A]/80 to-[#2A1B3D]/80 border-[#2D9CDB]/30 backdrop-blur-md hover:border-[#9B51E0]/50 transition-all duration-300 group-hover:glow-purple">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="text-4xl">{tool.image}</div>
                    <h3 className="text-2xl font-bold text-white">{tool.name}</h3>
                  </div>
                  <p className="text-[#B0B0B0] leading-relaxed mb-6">{tool.description}</p>
                  <Button variant="outline" className="border-[#2D9CDB] text-[#2D9CDB] hover:bg-[#2D9CDB] hover:text-white transition-all duration-300">
                    Learn More
                  </Button>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Security Details */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-[#0B0F2A]/80">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
                Security You Can <span className="text-crypto-gradient">Trust</span>
              </h2>
              <p className="text-xl text-[#B0B0B0] mb-8">
                Your security is our top priority. We employ multiple layers of protection 
                to ensure your assets are safe at all times.
              </p>
              
              <div className="space-y-6">
                {[
                  'Cold storage for 95% of user funds',
                  'Multi-signature wallet technology',
                  'Real-time fraud detection',
                  'Regular third-party security audits',
                  'Insurance coverage up to $250M'
                ].map((item, index) => (
                  <motion.div
                    key={index}
                    className="flex items-center gap-3"
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    viewport={{ once: true }}
                  >
                    <Shield className="h-6 w-6 text-[#2D9CDB] flex-shrink-0" />
                    <span className="text-white">{item}</span>
                  </motion.div>
                ))}
              </div>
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
                  <motion.div
                    className="w-40 h-40 border-4 border-[#2D9CDB] rounded-full flex items-center justify-center"
                    animate={{ rotate: [0, 360] }}
                    transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                  >
                    <Lock className="h-20 w-20 text-[#2D9CDB]" />
                  </motion.div>
                </div>

                {/* Security rings */}
                {[60, 80, 100].map((size, index) => (
                  <motion.div
                    key={index}
                    className="absolute border border-[#9B51E0]/30 rounded-full"
                    style={{
                      width: `${size * 2}px`,
                      height: `${size * 2}px`,
                      left: '50%',
                      top: '50%',
                      transform: 'translate(-50%, -50%)'
                    }}
                    animate={{ rotate: [0, -360] }}
                    transition={{
                      duration: 8 + index * 2,
                      repeat: Infinity,
                      ease: "linear"
                    }}
                  />
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <motion.div 
          className="max-w-4xl mx-auto text-center"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <div className="bg-gradient-to-r from-[#2D9CDB]/20 to-[#9B51E0]/20 rounded-3xl p-12 border border-[#2D9CDB]/30 backdrop-blur-md">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Ready to Experience the <span className="text-crypto-gradient">Future</span>?
            </h2>
            <p className="text-xl text-[#B0B0B0] mb-8 max-w-2xl mx-auto">
              Join millions of users who trust CryptoVault with their digital assets. 
              Start trading today with the most advanced crypto platform.
            </p>
            <Button className="bg-gradient-to-r from-[#2D9CDB] to-[#9B51E0] hover:from-[#9B51E0] hover:to-[#2D9CDB] text-white text-xl px-12 py-4 glow-blue hover:glow-purple transition-all duration-300">
              Get Started Now
            </Button>
          </div>
        </motion.div>
      </section>
    </div>
  );
}