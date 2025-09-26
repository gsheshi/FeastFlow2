import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { ChefHat, Heart, Users, Award } from 'lucide-react';
import aboutImage from '@assets/generated_images/About_section_cooking_lifestyle_09a4ea95.png';

export default function AboutSection() {
  //TODO: remove mock functionality
  const features = [
    {
      icon: ChefHat,
      title: 'Expert Recipes',
      description: 'Curated by professional chefs and passionate home cooks from around the world.',
    },
    {
      icon: Heart,
      title: 'Made with Love',
      description: 'Every recipe is tested and refined to ensure the perfect result every time.',
    },
    {
      icon: Users,
      title: 'Community Driven',
      description: 'Join a vibrant community of food lovers sharing tips, photos, and experiences.',
    },
    {
      icon: Award,
      title: 'Award Winning',
      description: 'Recognized as the top recipe platform for home cooks and culinary enthusiasts.',
    },
  ];

  const handleLearnMore = () => {
    console.log('Learn More clicked');
  };

  const handleJoinCommunity = () => {
    console.log('Join Community clicked');
  };

  return (
    <section id="about" className="py-16 bg-card">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="space-y-6">
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
                Where Cooking Meets
                <span className="text-primary block">Passion</span>
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                At FoodieLand, we believe that cooking is more than just preparing food—it's about 
                creating memories, sharing love, and bringing people together. Our platform connects 
                food enthusiasts from all walks of life to discover, share, and celebrate the joy of cooking.
              </p>
            </div>

            <p className="text-muted-foreground">
              Whether you're a beginner looking to master the basics or an experienced cook seeking 
              new challenges, our comprehensive collection of recipes, cooking tips, and step-by-step 
              guides will inspire your culinary journey.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Button 
                size="lg"
                onClick={handleLearnMore}
                data-testid="button-learn-more"
              >
                Learn More About Us
              </Button>
              <Button 
                variant="outline" 
                size="lg"
                onClick={handleJoinCommunity}
                data-testid="button-join-community"
              >
                Join Our Community
              </Button>
            </div>
          </div>

          {/* Image */}
          <div className="relative">
            <img 
              src={aboutImage} 
              alt="Hands preparing fresh ingredients in a warm kitchen" 
              className="w-full h-96 object-cover rounded-lg shadow-lg"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent rounded-lg"></div>
          </div>
        </div>

        {/* Features Grid */}
        <div className="mt-16">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <Card key={index} className="text-center hover-elevate transition-all duration-300">
                <CardContent className="p-6">
                  <div className="flex justify-center mb-4">
                    <div className="p-3 bg-primary/10 rounded-full">
                      <feature.icon className="h-8 w-8 text-primary" />
                    </div>
                  </div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {feature.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Stats Section */}
        <div className="mt-16 bg-primary rounded-lg p-8 text-center">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
            <div data-testid="stat-recipes-shared">
              <div className="text-3xl font-bold text-primary-foreground mb-2">50K+</div>
              <div className="text-primary-foreground/80">Recipes Shared</div>
            </div>
            <div data-testid="stat-active-cooks">
              <div className="text-3xl font-bold text-primary-foreground mb-2">100K+</div>
              <div className="text-primary-foreground/80">Active Cooks</div>
            </div>
            <div data-testid="stat-countries">
              <div className="text-3xl font-bold text-primary-foreground mb-2">150+</div>
              <div className="text-primary-foreground/80">Countries</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}