import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Switch } from './ui/switch';
import { Check, Star } from 'lucide-react';

const Pricing = () => {
  const [isAnnual, setIsAnnual] = useState(false);

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const plans = [
    {
      name: 'Starter',
      monthlyPrice: 299,
      annualPrice: 254, // 15% discount
      description: 'Perfect for small businesses getting started with AI',
      features: [
        'AI Website Chatbot',
        'Lead capture & qualification',
        'Basic Calendly integration',
        'Email notifications',
        'Setup & training included',
        'Email support'
      ],
      popular: false
    },
    {
      name: 'Growth',
      monthlyPrice: 599,
      annualPrice: 509, // 15% discount
      description: 'Most popular for growing businesses',
      features: [
        'Everything in Starter',
        'AI Phone Assistant',
        'Advanced scheduling system',
        'Review request automation',
        'Basic CRM (Airtable)',
        'Social media auto-replies',
        'Priority support',
        'Monthly optimization call'
      ],
      popular: true
    },
    {
      name: 'Pro',
      monthlyPrice: 999,
      annualPrice: 849, // 15% discount
      description: 'Complete automation for established businesses',
      features: [
        'Everything in Growth',
        'Full CRM setup & automation',
        'Custom workflow design',
        'Multi-channel integration',
        'Advanced analytics dashboard',
        'Dedicated success manager',
        'Weekly optimization calls',
        'Custom integrations'
      ],
      popular: false
    }
  ];

  const comparisonFeatures = [
    { feature: 'AI Website Chatbot', starter: true, growth: true, pro: true },
    { feature: 'Lead Capture & Qualification', starter: true, growth: true, pro: true },
    { feature: 'Basic Scheduling', starter: true, growth: false, pro: false },
    { feature: 'Advanced Scheduling', starter: false, growth: true, pro: true },
    { feature: 'AI Phone Assistant', starter: false, growth: true, pro: true },
    { feature: 'Review Automation', starter: false, growth: true, pro: true },
    { feature: 'Social Media Bots', starter: false, growth: true, pro: true },
    { feature: 'Basic CRM', starter: false, growth: true, pro: false },
    { feature: 'Full CRM Setup', starter: false, growth: false, pro: true },
    { feature: 'Custom Workflows', starter: false, growth: false, pro: true },
    { feature: 'Dedicated Manager', starter: false, growth: false, pro: true },
  ];

  return (
    <section id="pricing" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold font-sora mb-6">
            Simple, Transparent Pricing
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-8">
            Choose the plan that fits your business needs. All plans include setup, training, and ongoing support.
          </p>

          {/* Annual/Monthly Toggle */}
          <div className="flex items-center justify-center space-x-4 mb-12">
            <span className={`font-medium ${!isAnnual ? 'text-foreground' : 'text-muted-foreground'}`}>
              Monthly
            </span>
            <Switch checked={isAnnual} onCheckedChange={setIsAnnual} />
            <span className={`font-medium ${isAnnual ? 'text-foreground' : 'text-muted-foreground'}`}>
              Annual
            </span>
            {isAnnual && (
              <span className="bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200 px-2 py-1 rounded-full text-sm font-medium">
                Save 15%
              </span>
            )}
          </div>
        </div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {plans.map((plan, index) => (
            <Card key={index} className={`relative ${plan.popular ? 'border-primary shadow-lg scale-105' : ''}`}>
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <div className="bg-gradient-to-r from-primary to-secondary text-white px-4 py-2 rounded-full text-sm font-bold flex items-center">
                    <Star className="w-4 h-4 mr-1" />
                    Most Popular
                  </div>
                </div>
              )}
              <CardHeader className="text-center">
                <CardTitle className="text-2xl font-bold font-sora">{plan.name}</CardTitle>
                <div className="mt-4">
                  <span className="text-4xl font-bold">
                    ${isAnnual ? plan.annualPrice : plan.monthlyPrice}
                  </span>
                  <span className="text-muted-foreground">/month</span>
                </div>
                <p className="text-muted-foreground mt-2">{plan.description}</p>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center">
                      <Check className="w-5 h-5 text-green-500 mr-3 flex-shrink-0" />
                      <span className="text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>
                <Button 
                  className="w-full" 
                  variant={plan.popular ? 'default' : 'outline'}
                  onClick={() => scrollToSection('#contact')}
                >
                  Book a Call
                </Button>
                <p className="text-xs text-center text-muted-foreground mt-3">
                  Setup fee may apply for complex systems
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Comparison Table */}
        <div className="bg-background rounded-2xl p-8 overflow-x-auto">
          <h3 className="text-2xl font-bold font-sora text-center mb-8">Feature Comparison</h3>
          <table className="w-full">
            <thead>
              <tr className="border-b">
                <th className="text-left py-4 font-medium">Features</th>
                <th className="text-center py-4 font-medium">Starter</th>
                <th className="text-center py-4 font-medium">Growth</th>
                <th className="text-center py-4 font-medium">Pro</th>
              </tr>
            </thead>
            <tbody>
              {comparisonFeatures.map((item, index) => (
                <tr key={index} className="border-b">
                  <td className="py-3 text-sm">{item.feature}</td>
                  <td className="text-center py-3">
                    {item.starter ? (
                      <Check className="w-5 h-5 text-green-500 mx-auto" />
                    ) : (
                      <span className="text-muted-foreground">—</span>
                    )}
                  </td>
                  <td className="text-center py-3">
                    {item.growth ? (
                      <Check className="w-5 h-5 text-green-500 mx-auto" />
                    ) : (
                      <span className="text-muted-foreground">—</span>
                    )}
                  </td>
                  <td className="text-center py-3">
                    {item.pro ? (
                      <Check className="w-5 h-5 text-green-500 mx-auto" />
                    ) : (
                      <span className="text-muted-foreground">—</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
};

export default Pricing;