import { motion } from 'motion/react';
import { Users, Target, Award, Globe, Shield, Zap } from 'lucide-react';
import { Card } from './ui/card';

export function AboutPage() {
  const teamMembers = [
    {
      name: 'Alexandra Chen',
      role: 'CEO & Founder',
      avatar: '👩‍💼',
      bio: 'Former Goldman Sachs executive with 15 years in fintech and blockchain innovation.'
    },
    {
      name: 'Marcus Rodriguez',
      role: 'CTO',
      avatar: '👨‍💻',
      bio: 'Lead architect behind major DeFi protocols, expert in smart contract security.'
    },
    {
      name: 'Sarah Kim',
      role: 'Head of Security',
      avatar: '👩‍🔬',
      bio: 'Cybersecurity specialist with experience at NSA and top crypto exchanges.'
    },
    {
      name: 'David Thompson',
      role: 'Head of Product',
      avatar: '👨‍🚀',
      bio: 'Product strategist who built trading platforms used by millions worldwide.'
    }
  ];

  const values = [
    {
      icon: Shield,
      title: 'Security First',
      description: 'Your assets are protected by military-grade encryption and multi-signature wallets.'
    },
    {
      icon: Globe,
      title: 'Global Access',
      description: 'Democratizing finance for everyone, everywhere, with 24/7 accessibility.'
    },
    {
      icon: Zap,
      title: 'Innovation',
      description: 'Pushing the boundaries of what\'s possible in decentralized finance.'
    }
  ];

  const milestones = [
    { year: '2019', event: 'Company Founded', description: 'CryptoVault was born from a vision to democratize finance' },
    { year: '2020', event: 'Series A Funding', description: '$50M raised from leading venture capital firms' },
    { year: '2021', event: '1M+ Users', description: 'Reached our first million registered users milestone' },
    { year: '2022', event: 'Global Expansion', description: 'Launched in 50+ countries worldwide' },
    { year: '2023', event: 'DeFi Integration', description: 'Full decentralized finance ecosystem launched' },
    { year: '2024', event: 'Industry Leader', description: 'Recognized as the #1 crypto platform globally' }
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
            About <span className="text-crypto-gradient">CryptoVault</span>
          </motion.h1>
          <motion.p 
            className="text-xl text-[#B0B0B0] max-w-3xl mx-auto mb-12"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            We're on a mission to build the future of finance. Our platform combines 
            cutting-edge technology with uncompromising security to create the world's 
            most trusted crypto exchange.
          </motion.p>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-[#0B0F2A]/80">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <Card className="p-8 bg-gradient-to-br from-[#2D9CDB]/20 to-[#9B51E0]/20 border-[#2D9CDB]/30 backdrop-blur-md h-full">
                <Target className="h-12 w-12 text-[#2D9CDB] mb-6" />
                <h2 className="text-3xl font-bold text-white mb-6">Our Mission</h2>
                <p className="text-[#B0B0B0] text-lg leading-relaxed">
                  To democratize access to financial services through blockchain technology, 
                  providing everyone with the tools to build wealth and achieve financial freedom. 
                  We believe that decentralized finance is not just the future—it's the present.
                </p>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <Card className="p-8 bg-gradient-to-br from-[#9B51E0]/20 to-[#2D9CDB]/20 border-[#9B51E0]/30 backdrop-blur-md h-full">
                <Award className="h-12 w-12 text-[#9B51E0] mb-6" />
                <h2 className="text-3xl font-bold text-white mb-6">Our Vision</h2>
                <p className="text-[#B0B0B0] text-lg leading-relaxed">
                  A world where financial services are open, transparent, and accessible to all. 
                  We envision a future where traditional barriers to financial inclusion are 
                  eliminated through the power of decentralized technology.
                </p>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Core Values */}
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
              Our <span className="text-crypto-gradient">Values</span>
            </h2>
            <p className="text-xl text-[#B0B0B0] max-w-3xl mx-auto">
              These principles guide everything we do and shape the way we build products.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                viewport={{ once: true }}
                whileHover={{ y: -10 }}
                className="group"
              >
                <Card className="p-8 bg-[#1A1F3A]/50 border-[#2D9CDB]/20 backdrop-blur-md hover:border-[#2D9CDB]/50 transition-all duration-300 group-hover:glow-blue text-center">
                  <value.icon className="h-16 w-16 text-[#2D9CDB] mb-6 mx-auto group-hover:text-[#9B51E0] transition-colors duration-300" />
                  <h3 className="text-2xl font-bold text-white mb-4">{value.title}</h3>
                  <p className="text-[#B0B0B0] leading-relaxed">{value.description}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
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
              Our <span className="text-crypto-gradient">Journey</span>
            </h2>
            <p className="text-xl text-[#B0B0B0] max-w-3xl mx-auto">
              From startup to industry leader, here's how we've revolutionized crypto trading.
            </p>
          </motion.div>

          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-4 md:left-1/2 transform md:-translate-x-0.5 w-0.5 h-full bg-gradient-to-b from-[#2D9CDB] to-[#9B51E0]"></div>

            <div className="space-y-12">
              {milestones.map((milestone, index) => (
                <motion.div
                  key={index}
                  className={`flex items-center gap-8 ${index % 2 === 1 ? 'md:flex-row-reverse' : ''}`}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  {/* Timeline dot */}
                  <div className="flex-shrink-0 w-8 h-8 bg-gradient-to-r from-[#2D9CDB] to-[#9B51E0] rounded-full border-4 border-[#0B0F2A] relative z-10"></div>

                  <Card className="flex-1 p-6 bg-[#1A1F3A]/50 border-[#2D9CDB]/20 backdrop-blur-md">
                    <div className="flex items-center gap-4 mb-3">
                      <span className="text-2xl font-bold text-crypto-gradient">{milestone.year}</span>
                      <h3 className="text-xl font-bold text-white">{milestone.event}</h3>
                    </div>
                    <p className="text-[#B0B0B0]">{milestone.description}</p>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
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
              Meet Our <span className="text-crypto-gradient">Team</span>
            </h2>
            <p className="text-xl text-[#B0B0B0] max-w-3xl mx-auto">
              World-class experts in finance, technology, and blockchain innovation.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {teamMembers.map((member, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -10 }}
                className="group"
              >
                <Card className="p-6 bg-[#1A1F3A]/50 border-[#2D9CDB]/20 backdrop-blur-md hover:border-[#9B51E0]/50 transition-all duration-300 group-hover:glow-purple text-center">
                  <div className="text-6xl mb-4">{member.avatar}</div>
                  <h3 className="text-xl font-bold text-white mb-2">{member.name}</h3>
                  <p className="text-[#2D9CDB] font-medium mb-4">{member.role}</p>
                  <p className="text-[#B0B0B0] text-sm leading-relaxed">{member.bio}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-[#0B0F2A]/80">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            {[
              { number: '5M+', label: 'Active Users' },
              { number: '$50B+', label: 'Trading Volume' },
              { number: '100+', label: 'Cryptocurrencies' },
              { number: '99.9%', label: 'Uptime' }
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.5 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="group"
              >
                <div className="text-5xl md:text-6xl font-bold text-crypto-gradient mb-2 group-hover:scale-110 transition-transform duration-300">
                  {stat.number}
                </div>
                <div className="text-[#B0B0B0] text-lg">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}