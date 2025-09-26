import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Mail, Check } from 'lucide-react';

export default function NewsletterSection() {
  const [email, setEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      console.log('Newsletter subscription:', email);
      setIsSubscribed(true);
      setTimeout(() => {
        setIsSubscribed(false);
        setEmail('');
      }, 3000);
    }
  };

  return (
    <section className="py-16 bg-background">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <Card className="bg-gradient-to-r from-primary to-primary/80 border-none">
          <CardContent className="p-8 sm:p-12 text-center">
            <div className="flex justify-center mb-6">
              <div className="p-4 bg-white/20 rounded-full">
                <Mail className="h-8 w-8 text-white" />
              </div>
            </div>

            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              Stay Updated with FoodieLand
            </h2>
            <p className="text-lg text-white/90 mb-8 max-w-2xl mx-auto">
              Get the latest recipes, cooking tips, and culinary inspiration delivered 
              straight to your inbox. Join our community of food lovers!
            </p>

            {!isSubscribed ? (
              <form onSubmit={handleSubmit} className="max-w-md mx-auto">
                <div className="flex flex-col sm:flex-row gap-3">
                  <input
                    type="email"
                    placeholder="Enter your email address"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="flex-1 px-4 py-3 rounded-md border border-white/20 bg-white/95 backdrop-blur-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-white focus:border-transparent"
                    data-testid="input-newsletter-email"
                  />
                  <Button 
                    type="submit"
                    variant="secondary"
                    className="bg-white text-primary hover:bg-white/90 font-semibold px-6"
                    data-testid="button-subscribe"
                  >
                    Subscribe
                  </Button>
                </div>
                <p className="text-sm text-white/70 mt-3">
                  No spam, unsubscribe at any time. We respect your privacy.
                </p>
              </form>
            ) : (
              <div className="flex items-center justify-center gap-2 text-white">
                <Check className="h-6 w-6" />
                <span className="text-lg font-semibold">
                  Thanks for subscribing! Check your email for confirmation.
                </span>
              </div>
            )}

            {/* Newsletter Features */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-12 text-white/90">
              <div className="text-center">
                <div className="text-2xl font-bold text-white mb-1">Weekly</div>
                <div className="text-sm">Recipe Collections</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-white mb-1">Expert</div>
                <div className="text-sm">Cooking Tips</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-white mb-1">Exclusive</div>
                <div className="text-sm">Chef Interviews</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}