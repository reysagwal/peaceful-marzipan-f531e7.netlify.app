import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { TrendingUp, Clock, Phone } from 'lucide-react';

const CaseHighlights = () => {
  const cases = [
    {
      icon: TrendingUp,
      title: 'Dental clinic: +38% booked appointments',
      industry: 'Healthcare',
      challenge: 'Missing calls during patient appointments, slow booking process',
      solution: 'AI phone assistant + automated scheduling + follow-up sequences',
      results: [
        '38% increase in booked appointments',
        '90% reduction in missed calls',
        '24/7 booking availability',
        '15 hours/week saved on admin tasks'
      ],
      testimonial: '"The AI system books appointments while I\'m with patients. It\'s like having a full-time receptionist that never takes a break."',
      client: 'Dr. Sarah Chen, Victoria Dental Studio'
    },
    {
      icon: Clock,
      title: 'Salon: reply time cut from 12h to instant',
      industry: 'Beauty & Wellness',
      challenge: 'Slow response to Instagram DMs and booking inquiries',
      solution: 'Social DM bots + AI chatbot + automated booking system',
      results: [
        'Instant responses 24/7',
        '65% increase in online bookings',
        '40% more repeat customers',
        'Zero missed inquiries'
      ],
      testimonial: '"Our clients love getting instant responses. Bookings have never been easier, and we\'re busier than ever."',
      client: 'Maria Rodriguez, Westshore Hair Studio'
    },
    {
      icon: Phone,
      title: 'Law firm: 2x consult calls in 30 days',
      industry: 'Legal Services',
      challenge: 'Potential clients calling after hours, long response times',
      solution: 'AI phone assistant + lead qualification + CRM automation',
      results: [
        '2x increase in consultation calls',
        '100% after-hours coverage',
        '50% faster lead qualification',
        '25% higher conversion rate'
      ],
      testimonial: '"The AI assistant qualifies leads perfectly and books consultations even when we\'re in court. Game changer."',
      client: 'James Wilson, Wilson & Associates Law'
    }
  ];

  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold font-sora mb-6">
            Real Results from Victoria Businesses
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            See how local businesses are using AI automation to grow faster and work smarter
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {cases.map((caseStudy, index) => (
            <Card key={index} className="group hover:shadow-lg transition-all duration-300">
              <CardHeader>
                <div className="w-12 h-12 bg-gradient-to-r from-primary to-secondary rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                  <caseStudy.icon className="w-6 h-6 text-white" />
                </div>
                <CardTitle className="text-lg leading-tight">
                  {caseStudy.title}
                </CardTitle>
                <p className="text-sm text-primary font-medium">
                  {caseStudy.industry}
                </p>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4 text-sm leading-relaxed">
                  {caseStudy.challenge}
                </p>
                <Dialog>
                  <DialogTrigger asChild>
                    <Button variant="outline" size="sm" className="w-full">
                      View Details
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="max-w-2xl">
                    <DialogHeader>
                      <DialogTitle className="flex items-center">
                        <caseStudy.icon className="w-6 h-6 mr-2 text-primary" />
                        {caseStudy.title}
                      </DialogTitle>
                    </DialogHeader>
                    <div className="space-y-6">
                      <div>
                        <h4 className="font-semibold mb-2">Challenge</h4>
                        <p className="text-muted-foreground">{caseStudy.challenge}</p>
                      </div>
                      <div>
                        <h4 className="font-semibold mb-2">Solution</h4>
                        <p className="text-muted-foreground">{caseStudy.solution}</p>
                      </div>
                      <div>
                        <h4 className="font-semibold mb-2">Results</h4>
                        <ul className="space-y-2">
                          {caseStudy.results.map((result, idx) => (
                            <li key={idx} className="flex items-center text-sm">
                              <div className="w-1.5 h-1.5 bg-green-500 rounded-full mr-2" />
                              {result}
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div className="bg-muted/50 p-4 rounded-lg">
                        <p className="text-sm italic mb-2">"{caseStudy.testimonial}"</p>
                        <p className="text-xs text-muted-foreground">— {caseStudy.client}</p>
                      </div>
                    </div>
                  </DialogContent>
                </Dialog>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CaseHighlights;