import { Button } from '@/components/ui/button';
import { Search, Play } from 'lucide-react';
import heroImage from '@assets/generated_images/Gourmet_pasta_hero_image_e5447350.png';

export default function HeroSection() {
  const handleDiscoverRecipes = () => {
    console.log('Discover Recipes clicked');
    // Scroll to recipes section
    document.getElementById('recipes')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleWatchVideo = () => {
    console.log('Watch Video clicked');
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Search submitted');
  };

  return (
    <section className="relative min-h-[80vh] flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src={heroImage} 
          alt="Delicious gourmet pasta dish" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/40 to-black/20"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="space-y-6">
          {/* Main Heading */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight">
            Discover Amazing
            <span className="text-primary block mt-2">Recipes</span>
          </h1>
          
          {/* Subtitle */}
          <p className="text-lg sm:text-xl text-white/90 max-w-2xl mx-auto leading-relaxed">
            From quick weeknight dinners to gourmet weekend treats, find your next favorite dish 
            with our collection of delicious, tested recipes.
          </p>

          {/* Search Bar */}
          <form onSubmit={handleSearch} className="max-w-md mx-auto">
            <div className="relative">
              <input
                type="search"
                placeholder="Search for recipes..."
                className="w-full px-6 py-4 pr-12 text-foreground bg-white/95 backdrop-blur-sm rounded-full border border-white/20 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                data-testid="input-search-recipes"
              />
              <Button
                type="submit"
                size="icon"
                className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full"
                data-testid="button-search-submit"
              >
                <Search className="h-4 w-4" />
              </Button>
            </div>
          </form>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <Button 
              size="lg" 
              className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-3"
              onClick={handleDiscoverRecipes}
              data-testid="button-discover-recipes"
            >
              Discover Recipes
            </Button>
            <Button 
              variant="outline" 
              size="lg"
              className="bg-white/20 backdrop-blur-sm border-white/30 text-white hover:bg-white/30 px-6 py-3"
              onClick={handleWatchVideo}
              data-testid="button-watch-video"
            >
              <Play className="w-4 h-4 mr-2" />
              Watch Demo
            </Button>
          </div>

          {/* Stats */}
          <div className="flex items-center justify-center gap-8 pt-8 text-white/80">
            <div className="text-center" data-testid="stat-recipes">
              <div className="text-2xl font-bold text-white">10K+</div>
              <div className="text-sm">Recipes</div>
            </div>
            <div className="text-center" data-testid="stat-chefs">
              <div className="text-2xl font-bold text-white">500+</div>
              <div className="text-sm">Chefs</div>
            </div>
            <div className="text-center" data-testid="stat-users">
              <div className="text-2xl font-bold text-white">1M+</div>
              <div className="text-sm">Happy Users</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}