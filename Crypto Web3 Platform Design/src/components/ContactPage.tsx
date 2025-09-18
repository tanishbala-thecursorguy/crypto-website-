import { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Mail, 
  Phone, 
  MapPin, 
  Clock, 
  Send, 
  MessageCircle, 
  Headphones,
  Globe
} from 'lucide-react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';

export function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
    department: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission here
    console.log('Form submitted:', formData);
  };

  const contactMethods = [
    {
      icon: Headphones,
      title: '24/7 Live Support',
      description: 'Get instant help from our support team',
      info: 'Available in 15+ languages',
      action: 'Start Live Chat'
    },
    {
      icon: Mail,
      title: 'Email Support',
      description: 'Send us detailed questions or feedback',
      info: 'support@cryptovault.com',
      action: 'Send Email'
    },
    {
      icon: Phone,
      title: 'Phone Support',
      description: 'Speak directly with our experts',
      info: '+1 (555) 123-4567',
      action: 'Call Now'
    }
  ];

  const offices = [
    {
      city: 'San Francisco',
      country: 'USA',
      address: '123 Market Street, Suite 400',
      phone: '+1 (555) 123-4567',
      email: 'us@cryptovault.com'
    },
    {
      city: 'London',
      country: 'UK',
      address: '456 Oxford Street, Floor 10',
      phone: '+44 20 1234 5678',
      email: 'uk@cryptovault.com'
    },
    {
      city: 'Singapore',
      country: 'Singapore',
      address: '789 Marina Bay Drive, Level 25',
      phone: '+65 1234 5678',
      email: 'sg@cryptovault.com'
    }
  ];

  const faqItems = [
    {
      question: 'How do I create an account?',
      answer: 'Click "Get Started" and follow the simple 3-step registration process. You\'ll need a valid email address and phone number.'
    },
    {
      question: 'What are your trading fees?',
      answer: 'Our fees start at 0.1% for spot trading and decrease based on your monthly trading volume. Professional plans offer reduced fees.'
    },
    {
      question: 'How secure is my money?',
      answer: '95% of funds are stored in cold storage with multi-signature protection. We also carry insurance coverage up to $250M.'
    },
    {
      question: 'Can I withdraw anytime?',
      answer: 'Yes, withdrawals are processed 24/7. Crypto withdrawals typically take 10-30 minutes, bank transfers 1-3 business days.'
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
            Get in <span className="text-crypto-gradient">Touch</span>
          </motion.h1>
          <motion.p 
            className="text-xl text-[#B0B0B0] max-w-3xl mx-auto mb-12"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Have questions? We're here to help. Reach out to our team anytime, anywhere.
          </motion.p>
        </div>
      </section>

      {/* Contact Methods */}
      <section className="py-10 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8 mb-20">
            {contactMethods.map((method, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                whileHover={{ y: -10 }}
                className="group"
              >
                <Card className="p-8 bg-[#1A1F3A]/50 border-[#2D9CDB]/20 backdrop-blur-md hover:border-[#2D9CDB]/50 transition-all duration-300 group-hover:glow-blue text-center h-full">
                  <method.icon className="h-12 w-12 text-[#2D9CDB] mb-6 mx-auto group-hover:text-[#9B51E0] transition-colors duration-300" />
                  <h3 className="text-2xl font-bold text-white mb-4">{method.title}</h3>
                  <p className="text-[#B0B0B0] mb-4">{method.description}</p>
                  <p className="text-[#2D9CDB] font-medium mb-6">{method.info}</p>
                  <Button className="bg-gradient-to-r from-[#2D9CDB] to-[#9B51E0] hover:from-[#9B51E0] hover:to-[#2D9CDB] text-white w-full">
                    {method.action}
                  </Button>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form & Map */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-[#0B0F2A]/80">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <Card className="p-8 bg-[#1A1F3A]/50 border-[#2D9CDB]/20 backdrop-blur-md">
                <h2 className="text-3xl font-bold text-white mb-6">Send us a message</h2>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-white mb-2">Name</label>
                      <Input
                        placeholder="Your name"
                        value={formData.name}
                        onChange={(e) => setFormData({...formData, name: e.target.value})}
                        className="bg-[#2A3052]/50 border-[#2D9CDB]/30 text-white placeholder-[#B0B0B0] focus:border-[#2D9CDB]"
                      />
                    </div>
                    <div>
                      <label className="block text-white mb-2">Email</label>
                      <Input
                        type="email"
                        placeholder="your@email.com"
                        value={formData.email}
                        onChange={(e) => setFormData({...formData, email: e.target.value})}
                        className="bg-[#2A3052]/50 border-[#2D9CDB]/30 text-white placeholder-[#B0B0B0] focus:border-[#2D9CDB]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-white mb-2">Department</label>
                    <Select onValueChange={(value) => setFormData({...formData, department: value})}>
                      <SelectTrigger className="bg-[#2A3052]/50 border-[#2D9CDB]/30 text-white">
                        <SelectValue placeholder="Select department" />
                      </SelectTrigger>
                      <SelectContent className="bg-[#1A1F3A] border-[#2D9CDB]/30 text-white">
                        <SelectItem value="support">General Support</SelectItem>
                        <SelectItem value="sales">Sales</SelectItem>
                        <SelectItem value="partnerships">Partnerships</SelectItem>
                        <SelectItem value="press">Press & Media</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <label className="block text-white mb-2">Subject</label>
                    <Input
                      placeholder="What's this about?"
                      value={formData.subject}
                      onChange={(e) => setFormData({...formData, subject: e.target.value})}
                      className="bg-[#2A3052]/50 border-[#2D9CDB]/30 text-white placeholder-[#B0B0B0] focus:border-[#2D9CDB]"
                    />
                  </div>

                  <div>
                    <label className="block text-white mb-2">Message</label>
                    <Textarea
                      placeholder="Tell us how we can help..."
                      rows={6}
                      value={formData.message}
                      onChange={(e) => setFormData({...formData, message: e.target.value})}
                      className="bg-[#2A3052]/50 border-[#2D9CDB]/30 text-white placeholder-[#B0B0B0] focus:border-[#2D9CDB] resize-none"
                    />
                  </div>

                  <Button type="submit" className="bg-gradient-to-r from-[#2D9CDB] to-[#9B51E0] hover:from-[#9B51E0] hover:to-[#2D9CDB] text-white w-full py-3 glow-blue hover:glow-purple transition-all duration-300 group">
                    Send Message
                    <Send className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </form>
              </Card>
            </motion.div>

            {/* Map & Info */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="space-y-8"
            >
              {/* Map Placeholder */}
              <Card className="p-8 bg-gradient-to-br from-[#2D9CDB]/20 to-[#9B51E0]/20 border-[#2D9CDB]/30 backdrop-blur-md h-80">
                <div className="w-full h-full bg-[#1A1F3A]/50 rounded-lg flex items-center justify-center relative overflow-hidden">
                  <div className="text-center">
                    <Globe className="h-16 w-16 text-[#2D9CDB] mx-auto mb-4" />
                    <p className="text-white text-lg font-medium">Global Presence</p>
                    <p className="text-[#B0B0B0]">Offices worldwide</p>
                  </div>
                  
                  {/* Animated dots representing offices */}
                  {[...Array(6)].map((_, i) => (
                    <motion.div
                      key={i}
                      className="absolute w-3 h-3 bg-[#2D9CDB] rounded-full"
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
              </Card>

              {/* Contact Info */}
              <Card className="p-6 bg-[#1A1F3A]/50 border-[#2D9CDB]/20 backdrop-blur-md">
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <Clock className="h-5 w-5 text-[#2D9CDB]" />
                    <div>
                      <p className="text-white font-medium">Support Hours</p>
                      <p className="text-[#B0B0B0] text-sm">24/7 Live Chat & Email</p>
                      <p className="text-[#B0B0B0] text-sm">Phone: Mon-Fri 9AM-6PM PST</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-3">
                    <MessageCircle className="h-5 w-5 text-[#2D9CDB]" />
                    <div>
                      <p className="text-white font-medium">Response Time</p>
                      <p className="text-[#B0B0B0] text-sm">Live Chat: Instant</p>
                      <p className="text-[#B0B0B0] text-sm">Email: Within 2 hours</p>
                    </div>
                  </div>
                </div>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Office Locations */}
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
              Our <span className="text-crypto-gradient">Offices</span>
            </h2>
            <p className="text-xl text-[#B0B0B0] max-w-3xl mx-auto">
              Visit us at one of our global offices or reach out to your local team.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {offices.map((office, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                viewport={{ once: true }}
                whileHover={{ y: -10 }}
                className="group"
              >
                <Card className="p-6 bg-[#1A1F3A]/50 border-[#2D9CDB]/20 backdrop-blur-md hover:border-[#9B51E0]/50 transition-all duration-300 group-hover:glow-purple">
                  <h3 className="text-2xl font-bold text-white mb-2">{office.city}</h3>
                  <p className="text-[#2D9CDB] font-medium mb-4">{office.country}</p>
                  
                  <div className="space-y-3">
                    <div className="flex items-start gap-3">
                      <MapPin className="h-5 w-5 text-[#B0B0B0] flex-shrink-0 mt-0.5" />
                      <p className="text-[#B0B0B0] text-sm">{office.address}</p>
                    </div>
                    
                    <div className="flex items-center gap-3">
                      <Phone className="h-5 w-5 text-[#B0B0B0] flex-shrink-0" />
                      <p className="text-[#B0B0B0] text-sm">{office.phone}</p>
                    </div>
                    
                    <div className="flex items-center gap-3">
                      <Mail className="h-5 w-5 text-[#B0B0B0] flex-shrink-0" />
                      <p className="text-[#2D9CDB] text-sm hover:underline cursor-pointer">{office.email}</p>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-[#0B0F2A]/80">
        <div className="max-w-4xl mx-auto">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Common <span className="text-crypto-gradient">Questions</span>
            </h2>
            <p className="text-xl text-[#B0B0B0]">
              Find quick answers to frequently asked questions.
            </p>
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
              Still Have <span className="text-crypto-gradient">Questions</span>?
            </h2>
            <p className="text-xl text-[#B0B0B0] mb-8 max-w-2xl mx-auto">
              Our team of crypto experts is ready to help. Get in touch and we'll 
              respond within 2 hours.
            </p>
            <Button className="bg-gradient-to-r from-[#2D9CDB] to-[#9B51E0] hover:from-[#9B51E0] hover:to-[#2D9CDB] text-white text-xl px-12 py-4 glow-blue hover:glow-purple transition-all duration-300">
              Contact Support Now
            </Button>
          </div>
        </motion.div>
      </section>
    </div>
  );
}