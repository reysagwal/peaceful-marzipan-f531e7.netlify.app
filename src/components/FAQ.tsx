import React from 'react';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from './ui/accordion';

const FAQ = () => {
  const faqs = [
    {
      question: 'How much does AI automation cost?',
      answer: 'Our pricing starts at $299/month for basic automation (chatbot + scheduling). Most businesses see ROI within 30-60 days through increased bookings and time savings. We offer transparent monthly pricing with no long-term contracts.'
    },
    {
      question: 'How long does implementation take?',
      answer: 'Most automations are live within 1-2 weeks. Simple setups (chatbot + scheduling) can be ready in 3-5 days, while complex integrations (full CRM + multi-channel bots) may take 2-3 weeks. We handle everything so you can focus on your business.'
    },
    {
      question: 'Is my customer data secure and private?',
      answer: 'Absolutely. We use enterprise-grade security, encrypted data storage, and comply with Canadian privacy laws. Your data stays in Canada, and we never share customer information with third parties. You maintain full ownership of your data.'
    },
    {
      question: 'Will this work with my existing tools?',
      answer: 'Yes! We integrate with popular tools like Google Calendar, Calendly, existing websites, social media accounts, and most CRM systems. If you don\'t have these tools, we can set them up for you as part of the implementation.'
    },
    {
      question: 'What industries do you work with?',
      answer: 'We specialize in service-based businesses in Victoria: law firms, dental/medical practices, salons, restaurants, fitness studios, real estate, trades, and consulting. Our AI is trained specifically for local business needs and customer expectations.'
    },
    {
      question: 'Do I need technical knowledge to use this?',
      answer: 'Not at all! We handle all the technical setup and provide simple dashboards for monitoring. Most clients just watch the bookings come in. We provide training and ongoing support to ensure you get maximum value from your automation.'
    },
    {
      question: 'What if customers prefer talking to humans?',
      answer: 'Our AI is designed to enhance, not replace, human interaction. It handles routine tasks (FAQs, booking, basic info) and seamlessly transfers complex inquiries to you. Customers often don\'t realize they\'re chatting with AI initially.'
    },
    {
      question: 'Can I cancel anytime?',
      answer: 'Yes, all our plans are month-to-month with no long-term contracts. We\'re confident you\'ll see value quickly, but if you need to cancel, just give us 30 days notice. You keep all your data and can export everything.'
    }
  ];

  return (
    <section className="py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold font-sora mb-6">
            Frequently Asked Questions
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Everything you need to know about AI automation for your Victoria business
          </p>
        </div>

        <div className="max-w-3xl mx-auto">
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`} className="border rounded-lg px-6">
                <AccordionTrigger className="text-left font-medium">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
};

export default FAQ;