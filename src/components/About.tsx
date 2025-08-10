import React from 'react';
import { Card, CardContent } from './ui/card';
import { Target, Users, Zap, Shield } from 'lucide-react';

const About = () => {
  const values = [
    {
      icon: Target,
      title: 'Local Focus',
      description: 'We understand Victoria businesses and their unique needs'
    },
    {
      icon: Users,
      title: 'Human-Centered',
      description: 'AI that enhances relationships, not replaces them'
    },
    {
      icon: Zap,
      title: 'Results-Driven',
      description: 'Every automation is designed to increase your revenue'
    },
    {
      icon: Shield,
      title: 'Reliable Support',
      description: 'Local team providing ongoing optimization and support'
    }
  ];

  const process = [
    {
      step: '1',
      title: 'Discovery Call',
      description: 'We analyze your current processes and identify automation opportunities'
    },
    {
      step: '2',
      title: 'Custom Setup',
      description: 'Our team builds and configures your AI systems to match your business'
    },
    {
      step: '3',
      title: 'Training & Launch',
      description: 'We train your team and launch your automation with full support'
    },
    {
      step: '4',
      title: 'Ongoing Optimization',
      description: 'Regular check-ins to improve performance and add new features'
    }
  ];

  return (
    <section id="about" className="py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold font-sora mb-6">
            About TechNovaAI
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Bringing enterprise-grade automation to local businesses in Victoria, BC
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 mb-20">
          {/* Mission & Story */}
          <div>
            <h3 className="text-2xl font-bold font-sora mb-6">Our Mission</h3>
            <p className="text-muted-foreground mb-6 leading-relaxed">
              We believe every local business deserves access to the same AI automation tools 
              that big corporations use. Our mission is to level the playing field by making 
              enterprise-grade automation affordable and accessible for Victoria's service businesses.
            </p>
            <p className="text-muted-foreground mb-6 leading-relaxed">
              Founded by local entrepreneurs who understand the challenges of running a service 
              business, we've experienced firsthand the frustration of missed calls, manual booking 
              processes, and lost leads. That's why we're passionate about helping businesses 
              automate these pain points.
            </p>
            <div className="bg-muted/30 p-6 rounded-xl">
              <h4 className="font-semibold mb-2">Why Victoria?</h4>
              <p className="text-sm text-muted-foreground">
                Victoria's business community is tight-knit and collaborative. We're not just 
                service providers — we're your neighbors, supporting local businesses to thrive 
                in an increasingly digital world.
              </p>
            </div>
          </div>

          {/* Placeholder for team photo */}
          <div className="bg-muted/30 rounded-2xl p-8 flex items-center justify-center">
            <div className="text-center">
              <div className="w-32 h-32 bg-gradient-to-r from-primary to-secondary rounded-full mx-auto mb-4 flex items-center justify-center">
                <Users className="w-16 h-16 text-white" />
              </div>
              <p className="text-muted-foreground">
                Team photo with Victoria landmarks
              </p>
            </div>
          </div>
        </div>

        {/* Values */}
        <div className="mb-20">
          <h3 className="text-2xl font-bold font-sora text-center mb-12">Our Values</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <Card key={index} className="text-center">
                <CardContent className="p-6">
                  <div className="w-12 h-12 bg-gradient-to-r from-primary to-secondary rounded-xl flex items-center justify-center mx-auto mb-4">
                    <value.icon className="w-6 h-6 text-white" />
                  </div>
                  <h4 className="font-semibold mb-2">{value.title}</h4>
                  <p className="text-sm text-muted-foreground">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Delivery Process */}
        <div>
          <h3 className="text-2xl font-bold font-sora text-center mb-12">Our Delivery Process</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {process.map((step, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-gradient-to-r from-primary to-secondary rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-white font-bold text-xl">{step.step}</span>
                </div>
                <h4 className="font-semibold mb-2">{step.title}</h4>
                <p className="text-sm text-muted-foreground">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;