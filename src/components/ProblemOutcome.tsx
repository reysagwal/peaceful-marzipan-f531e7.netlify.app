import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Clock, PhoneOff, MessageSquareX, Calendar, Zap, Target, Eye, Star } from 'lucide-react';

const ProblemOutcome = () => {
  const problems = [
    {
      icon: Clock,
      title: 'Missed calls after hours',
      description: 'Potential customers call when you\'re closed and never call back'
    },
    {
      icon: PhoneOff,
      title: 'Slow response times',
      description: 'Hours or days to respond to inquiries while competitors respond instantly'
    },
    {
      icon: MessageSquareX,
      title: 'No follow-up',
      description: 'Leads slip through the cracks without proper nurturing sequences'
    },
    {
      icon: Calendar,
      title: 'Manual booking chaos',
      description: 'Back-and-forth emails and calls just to schedule one appointment'
    }
  ];

  const outcomes = [
    {
      icon: Zap,
      title: '24/7 instant replies',
      description: 'AI responds to every inquiry within seconds, any time of day'
    },
    {
      icon: Target,
      title: 'Instant scheduling',
      description: 'Customers book appointments directly without human intervention'
    },
    {
      icon: Eye,
      title: 'Pipeline visibility',
      description: 'See every lead, interaction, and conversion in one dashboard'
    },
    {
      icon: Star,
      title: 'More reviews',
      description: 'Automated follow-ups that turn customers into 5-star reviews'
    }
  ];

  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold font-sora mb-6">
            Stop Losing Money to Manual Processes
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Every missed call, delayed response, and manual task is costing you customers
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Problems */}
          <div>
            <h3 className="text-2xl font-bold font-sora mb-8 text-center lg:text-left">
              Common Problems
            </h3>
            <div className="space-y-6">
              {problems.map((problem, index) => (
                <Card key={index} className="border-red-200 dark:border-red-800">
                  <CardHeader className="pb-3">
                    <CardTitle className="flex items-center text-lg">
                      <problem.icon className="w-5 h-5 text-red-500 mr-3" />
                      {problem.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">{problem.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Outcomes */}
          <div>
            <h3 className="text-2xl font-bold font-sora mb-8 text-center lg:text-left">
              AI-Powered Outcomes
            </h3>
            <div className="space-y-6">
              {outcomes.map((outcome, index) => (
                <Card key={index} className="border-green-200 dark:border-green-800">
                  <CardHeader className="pb-3">
                    <CardTitle className="flex items-center text-lg">
                      <outcome.icon className="w-5 h-5 text-green-500 mr-3" />
                      {outcome.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">{outcome.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProblemOutcome;