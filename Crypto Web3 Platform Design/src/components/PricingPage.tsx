import { useState } from 'react';
import { motion } from 'motion/react';
import { Check, Star, Zap, Crown } from 'lucide-react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Switch } from './ui/switch';

export function PricingPage() {
  const [isYearly, setIsYearly] = useState(false);

  const plans = [
    {
      name: 'Starter',
      icon: Star,
      monthlyPrice: 0,
      yearlyPrice: 0,
      description: 'Perfect for beginners getting started with crypto trading',
      features: [
        'Basic spot trading',
        'Mobile app access',
        'Email support',
        '10 free trades per month',
        'Basic charts and indicators',
        'Standard withdrawal limits'
      ],
      highlighted: false,
      buttonText: 'Get Started Free',
      popular: false
    },
    {
      name: 'Professional',
      icon: Zap,
      monthlyPrice: 29,
      yearlyPrice: 290,
      description: 'Advanced tools for serious traders and investors',
      features: [
        'All Starter features',
        'Advanced trading tools',
        'Futures and margin trading',
        'Priority customer support',
        'Advanced charting suite',
        'Portfolio analytics',
        'API access',
        'Higher withdrawal limits',
        'Staking rewards up to 8% APY'
      ],
      highlighted: true,
      buttonText: 'Start Professional',
      popular: true
    },
    {
      name: 'Enterprise',
      icon: Crown,
      monthlyPrice: 99,
      yearlyPrice: 990,
      description: 'Institutional-grade features for high-volume trading',
      features: [
        'All Professional features',
        'White-glove onboarding',
        'Dedicated account manager',
        'Custom trading solutions',
        'Advanced risk management',
        'Institutional custody',
        'OTC trading desk',
        'Custom integrations',
        'Premium staking up to 12% APY',
        'Regulatory compliance tools'
      ],
      highlighted: false,
      buttonText: 'Contact Sales',
      popular: false
    }
  ];

  const faqItems = [
    {
      question: 'Can I change plans anytime?',
      answer: 'Yes, you can upgrade or downgrade your plan at any time. Changes take effect immediately and we\'ll prorate any billing adjustments.'
    },
    {
      question: 'Are there any hidden fees?',
      answer: 'No hidden fees. Our pricing is transparent. Trading fees are clearly displayed and there are no surprise charges.'
    },
    {
      question: 'What payment methods do you accept?',
      answer: 'We accept major credit cards, bank transfers, and cryptocurrency payments for subscription fees.'
    },
    {
      question: 'Is there a free trial for paid plans?',
      answer: 'Yes, all paid plans come with a 14-day free trial. No credit card required to start your trial.'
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
            Simple, Transparent <span className="text-crypto-gradient">Pricing</span>
          </motion.h1>
          <motion.p 
            className="text-xl text-[#B0B0B0] max-w-3xl mx-auto mb-12"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Choose the perfect plan for your trading needs. Start free and upgrade as you grow.
          </motion.p>

          {/* Billing Toggle */}
          <motion.div 
            className="flex items-center justify-center gap-4 mb-16"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <span className={`text-lg ${!isYearly ? 'text-white' : 'text-[#B0B0B0]'}`}>Monthly</span>
            <Switch
              checked={isYearly}
              onCheckedChange={setIsYearly}
              className="data-[state=checked]:bg-gradient-to-r data-[state=checked]:from-[#2D9CDB] data-[state=checked]:to-[#9B51E0]"
            />
            <span className={`text-lg ${isYearly ? 'text-white' : 'text-[#B0B0B0]'}`}>
              Yearly
              <span className="text-[#2D9CDB] text-sm ml-2">(Save 20%)</span>
            </span>
          </motion.div>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="py-10 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-3 gap-8">
            {plans.map((plan, index) => {
              const price = isYearly ? plan.yearlyPrice : plan.monthlyPrice;
              const savings = plan.monthlyPrice * 12 - plan.yearlyPrice;
              
              return (
                <motion.div
                  key={index}
                  className="relative group"
                  initial={{ opacity: 0, y: 50 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.2 }}
                  whileHover={{ y: -10 }}
                >
                  {plan.popular && (
                    <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 z-10">
                      <span className="bg-gradient-to-r from-[#2D9CDB] to-[#9B51E0] text-white px-4 py-2 rounded-full text-sm font-bold">
                        Most Popular
                      </span>
                    </div>
                  )}

                  <Card className={`p-8 h-full backdrop-blur-md transition-all duration-300 ${
                    plan.highlighted
                      ? 'bg-gradient-to-br from-[#2D9CDB]/20 to-[#9B51E0]/20 border-[#2D9CDB]/50 glow-blue'
                      : 'bg-[#1A1F3A]/50 border-[#2D9CDB]/20 group-hover:border-[#2D9CDB]/50'
                  }`}>
                    <div className="text-center mb-8">
                      <plan.icon className={`h-12 w-12 mx-auto mb-4 ${
                        plan.highlighted ? 'text-[#2D9CDB]' : 'text-[#9B51E0]'
                      }`} />
                      <h3 className="text-2xl font-bold text-white mb-2">{plan.name}</h3>
                      <p className="text-[#B0B0B0] text-sm mb-6">{plan.description}</p>
                      
                      <div className="mb-4">
                        <div className="flex items-baseline justify-center gap-1">
                          <span className="text-4xl font-bold text-crypto-gradient">
                            ${price}
                          </span>
                          {plan.monthlyPrice > 0 && (
                            <span className="text-[#B0B0B0]">
                              /{isYearly ? 'year' : 'month'}
                            </span>
                          )}
                        </div>
                        {isYearly && plan.monthlyPrice > 0 && savings > 0 && (
                          <p className="text-[#2D9CDB] text-sm mt-2">
                            Save ${savings} per year
                          </p>
                        )}
                      </div>

                      <Button 
                        className={`w-full mb-8 transition-all duration-300 ${
                          plan.highlighted
                            ? 'bg-gradient-to-r from-[#2D9CDB] to-[#9B51E0] hover:from-[#9B51E0] hover:to-[#2D9CDB] text-white glow-blue hover:glow-purple'
                            : 'border-[#2D9CDB] text-[#2D9CDB] hover:bg-[#2D9CDB] hover:text-white'
                        }`}
                        variant={plan.highlighted ? 'default' : 'outline'}
                      >
                        {plan.buttonText}
                      </Button>
                    </div>

                    <div className="space-y-4">
                      <p className="text-white font-medium mb-4">Everything included:</p>
                      {plan.features.map((feature, featureIndex) => (
                        <motion.div
                          key={featureIndex}
                          className="flex items-start gap-3"
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ duration: 0.3, delay: (index * 0.2) + (featureIndex * 0.1) }}
                        >
                          <Check className="h-5 w-5 text-[#2D9CDB] flex-shrink-0 mt-0.5" />
                          <span className="text-[#B0B0B0] text-sm">{feature}</span>
                        </motion.div>
                      ))}
                    </div>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Feature Comparison */}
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
              Compare <span className="text-crypto-gradient">Plans</span>
            </h2>
            <p className="text-xl text-[#B0B0B0] max-w-3xl mx-auto">
              Detailed comparison of all features across our plans.
            </p>
          </motion.div>

          <div className="overflow-x-auto">
            <motion.table 
              className="w-full"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <thead>
                <tr className="border-b border-[#2D9CDB]/20">
                  <th className="text-left py-4 px-6 text-white font-bold">Features</th>
                  <th className="text-center py-4 px-6 text-white font-bold">Starter</th>
                  <th className="text-center py-4 px-6 text-white font-bold">Professional</th>
                  <th className="text-center py-4 px-6 text-white font-bold">Enterprise</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ['Spot Trading', true, true, true],
                  ['Mobile App', true, true, true],
                  ['Advanced Charts', false, true, true],
                  ['Futures Trading', false, true, true],
                  ['API Access', false, true, true],
                  ['Priority Support', false, true, true],
                  ['OTC Trading', false, false, true],
                  ['Dedicated Manager', false, false, true]
                ].map(([feature, starter, pro, enterprise], index) => (
                  <motion.tr 
                    key={index}
                    className="border-b border-[#2D9CDB]/10"
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    viewport={{ once: true }}
                  >
                    <td className="py-4 px-6 text-[#B0B0B0]">{feature}</td>
                    <td className="py-4 px-6 text-center">
                      {starter ? <Check className="h-5 w-5 text-[#2D9CDB] mx-auto" /> : <span className="text-[#B0B0B0]">—</span>}
                    </td>
                    <td className="py-4 px-6 text-center">
                      {pro ? <Check className="h-5 w-5 text-[#2D9CDB] mx-auto" /> : <span className="text-[#B0B0B0]">—</span>}
                    </td>
                    <td className="py-4 px-6 text-center">
                      {enterprise ? <Check className="h-5 w-5 text-[#2D9CDB] mx-auto" /> : <span className="text-[#B0B0B0]">—</span>}
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </motion.table>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Frequently Asked <span className="text-crypto-gradient">Questions</span>
            </h2>
          </motion.div>

          <div className="space-y-6">
            {faqItems.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="p-6 bg-[#1A1F3A]/50 border-[#2D9CDB]/20 backdrop-blur-md">
                  <h3 className="text-xl font-bold text-white mb-3">{item.question}</h3>
                  <p className="text-[#B0B0B0] leading-relaxed">{item.answer}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-[#0B0F2A]/80">
        <motion.div 
          className="max-w-4xl mx-auto text-center"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <div className="bg-gradient-to-r from-[#2D9CDB]/20 to-[#9B51E0]/20 rounded-3xl p-12 border border-[#2D9CDB]/30 backdrop-blur-md">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Ready to Get <span className="text-crypto-gradient">Started</span>?
            </h2>
            <p className="text-xl text-[#B0B0B0] mb-8 max-w-2xl mx-auto">
              Join millions of traders who trust CryptoVault. Start with our free plan 
              and upgrade when you're ready for more advanced features.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button className="bg-gradient-to-r from-[#2D9CDB] to-[#9B51E0] hover:from-[#9B51E0] hover:to-[#2D9CDB] text-white text-lg px-8 py-3 glow-blue hover:glow-purple transition-all duration-300">
                Start Free Trial
              </Button>
              <Button variant="outline" className="border-[#2D9CDB] text-[#2D9CDB] hover:bg-[#2D9CDB] hover:text-white text-lg px-8 py-3 transition-all duration-300">
                Contact Sales
              </Button>
            </div>
          </div>
        </motion.div>
      </section>
    </div>
  );
}