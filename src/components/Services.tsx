import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { 
  MessageSquare, 
  Phone, 
  Calendar, 
  Database, 
  Star, 
  MessageCircle,
  ArrowRight 
} from 'lucide-react';

const Services = () => {
  const services = [
    {
      icon: MessageSquare,
      title: 'AI Website Chatbot',
      description: 'FAQ + lead capture',
      details: 'Intelligent chatbot that answers common questions, qualifies leads, and captures contact information 24/7. Integrates seamlessly with your website and captures every visitor interaction.',
      features: [
        'Custom trained on your business',
        'Lead qualification & capture',
        'FAQ automation',
        'CRM integration'
      ]
    },
    {
      icon: Phone,
      title: 'AI Phone Assistant',
      description: 'Call routing + voicemail to text',
      details: 'Smart phone system that routes calls, takes messages, and converts voicemails to text. Never miss another important call or inquiry from potential customers.',
      features: [
        'Intelligent call routing',
        'Voicemail transcription',
        'After-hours coverage',
        'Call analytics & reporting'
      ]
    },
    {
      icon: Calendar,
      title: 'Appointment Scheduling',
      description: 'Calendly integration',
      details: 'Automated booking system that syncs with your calendar, sends confirmations, and reduces no-shows with smart reminders. Customers can book instantly without back-and-forth.',
      features: [
        'Real-time calendar sync',
        'Automated confirmations',
        'No-show reduction',
        'Multiple service types'
      ]
    },
    {
      icon: Database,
      title: 'CRM & Airtable Pipelines',
      description: 'Lead tracking + status',
      details: 'Complete customer relationship management with automated lead tracking, status updates, and pipeline visibility. See every interaction and never lose a potential customer.',
      features: [
        'Lead tracking & scoring',
        'Automated follow-ups',
        'Pipeline visibility',
        'Custom workflows'
      ]
    },
    {
      icon: Star,
      title: 'Review Requests & Re-engagement',
      description: 'Automated SMS/email',
      details: 'Systematic approach to collecting reviews and re-engaging past customers. Automated sequences that turn satisfied customers into 5-star reviews and repeat business.',
      features: [
        'Automated review requests',
        'Multi-channel follow-up',
        'Customer re-engagement',
        'Reputation management'
      ]
    },
    {
      icon: MessageCircle,
      title: 'Social DM Bots',
      description: 'Instagram/WhatsApp/FB auto-replies',
      details: 'Automated responses across all your social media channels. Engage with customers instantly on Instagram, WhatsApp, and Facebook with intelligent auto-replies.',
      features: [
        'Multi-platform coverage',
        'Instant auto-replies',
        'Lead qualification',
        'Social media integration'
      ]
    }
  ];

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="services" className="py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold font-sora mb-6">
            What We Automate for You
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Complete AI automation solutions that work together to capture more leads, 
            book more appointments, and grow your business while you focus on what you do best.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {services.map((service, index) => (
            <Card key={index} className="group hover:shadow-lg transition-all duration-300">
              <CardHeader>
                <div className="w-12 h-12 bg-gradient-to-r from-primary to-secondary rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                  <service.icon className="w-6 h-6 text-white" />
                </div>
                <CardTitle className="text-xl mb-2">{service.title}</CardTitle>
                <p className="text-primary font-medium">{service.description}</p>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4 leading-relaxed">
                  {service.details}
                </p>
                <ul className="space-y-2 mb-6">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center text-sm">
                      <div className="w-1.5 h-1.5 bg-primary rounded-full mr-2" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <Button variant="outline" size="sm" className="w-full group-hover:bg-primary group-hover:text-white">
                  Add to Package
                  <ArrowRight size={16} className="ml-2" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* CTA Banner */}
        <div className="bg-gradient-to-r from-primary/10 to-secondary/10 rounded-2xl p-8 text-center">
          <h3 className="text-2xl font-bold font-sora mb-4">
            Not sure what you need?
          </h3>
          <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
            Get a free 15-minute automation audit. We'll analyze your current processes 
            and show you exactly how AI can help your business grow.
          </p>
          <Button size="lg" onClick={() => scrollToSection('#contact')}>
            Get Free Audit
            <ArrowRight size={20} className="ml-2" />
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Services;