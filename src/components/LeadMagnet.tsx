import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Select } from './ui/select';
import { CheckCircle, Gift } from 'lucide-react';

const LeadMagnet = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    businessType: '',
    bottleneck: '',
    consent: false
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Here you would typically send the data to your backend
    console.log('Form submitted:', formData);
    setIsSubmitted(true);
    setTimeout(() => setIsSubmitted(false), 5000);
  };

  const handleInputChange = (field: string, value: string | boolean) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  if (isSubmitted) {
    return (
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <Card className="max-w-2xl mx-auto text-center border-green-200 dark:border-green-800">
            <CardContent className="p-12">
              <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-6" />
              <h3 className="text-2xl font-bold font-sora mb-4">
                Thank You! We'll Be In Touch Soon
              </h3>
              <p className="text-muted-foreground mb-6">
                We've received your request for a free automation audit. 
                Our team will review your information and contact you within 24 hours 
                to schedule your personalized consultation.
              </p>
              <p className="text-sm text-muted-foreground">
                Check your email for confirmation and next steps.
              </p>
            </CardContent>
          </Card>
        </div>
      </section>
    );
  }

  return (
    <section className="py-20 bg-gradient-to-r from-primary/5 to-secondary/5">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <Card className="max-w-2xl mx-auto">
          <CardHeader className="text-center">
            <div className="w-16 h-16 bg-gradient-to-r from-primary to-secondary rounded-2xl flex items-center justify-center mx-auto mb-4">
              <Gift className="w-8 h-8 text-white" />
            </div>
            <CardTitle className="text-3xl font-bold font-sora">
              Free 15-Minute Automation Audit
            </CardTitle>
            <p className="text-muted-foreground mt-4">
              Discover exactly how AI can automate your business processes and increase your revenue. 
              No sales pitch — just actionable insights tailored to your business.
            </p>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Name *</label>
                  <Input
                    required
                    value={formData.name}
                    onChange={(e) => handleInputChange('name', e.target.value)}
                    placeholder="Your full name"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Email *</label>
                  <Input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => handleInputChange('email', e.target.value)}
                    placeholder="your@email.com"
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Phone *</label>
                  <Input
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) => handleInputChange('phone', e.target.value)}
                    placeholder="(250) 123-4567"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Business Type *</label>
                  <Select
                    required
                    value={formData.businessType}
                    onChange={(e) => handleInputChange('businessType', e.target.value)}
                  >
                    <option value="">Select your industry</option>
                    <option value="legal">Legal Services</option>
                    <option value="healthcare">Healthcare/Dental</option>
                    <option value="beauty">Beauty/Salon</option>
                    <option value="restaurant">Restaurant/Food</option>
                    <option value="fitness">Fitness/Wellness</option>
                    <option value="realestate">Real Estate</option>
                    <option value="trades">Trades/Construction</option>
                    <option value="consulting">Consulting</option>
                    <option value="other">Other</option>
                  </Select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Biggest Bottleneck *</label>
                <Select
                  required
                  value={formData.bottleneck}
                  onChange={(e) => handleInputChange('bottleneck', e.target.value)}
                >
                  <option value="">What's your biggest challenge?</option>
                  <option value="missed-calls">Missing calls after hours</option>
                  <option value="slow-response">Slow response to inquiries</option>
                  <option value="booking-chaos">Manual booking process</option>
                  <option value="no-followup">No follow-up system</option>
                  <option value="lead-tracking">Can't track leads properly</option>
                  <option value="social-media">Social media management</option>
                  <option value="reviews">Getting more reviews</option>
                  <option value="other">Other</option>
                </Select>
              </div>

              <div className="flex items-start space-x-3">
                <input
                  type="checkbox"
                  id="consent"
                  required
                  checked={formData.consent}
                  onChange={(e) => handleInputChange('consent', e.target.checked)}
                  className="mt-1"
                />
                <label htmlFor="consent" className="text-sm text-muted-foreground">
                  I agree to receive communications from TechNovaAI about automation solutions. 
                  I can unsubscribe at any time. *
                </label>
              </div>

              <Button type="submit" size="lg" className="w-full">
                Get My Free Audit
              </Button>

              <p className="text-xs text-center text-muted-foreground">
                No spam, no sales pressure. Just valuable insights about how AI can help your business.
              </p>
            </form>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};

export default LeadMagnet;