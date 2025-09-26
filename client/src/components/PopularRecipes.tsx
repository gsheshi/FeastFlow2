import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Clock, Star, Users, Heart, TrendingUp } from 'lucide-react';
import popularImage from '@assets/generated_images/Popular_recipes_grid_bab0b5ba.png';

export default function PopularRecipes() {
  //TODO: remove mock functionality
  const popularRecipes = [
    {
      id: 1,
      title: 'Fluffy Pancakes with Berries',
      cookTime: '15 min',
      rating: 4.9,
      reviews: 342,
      servings: 4,
      category: 'Breakfast',
      trending: true,
      likes: 1234,
    },
    {
      id: 2,
      title: 'Fresh Garden Salad',
      cookTime: '10 min',
      rating: 4.7,
      reviews: 198,
      servings: 2,
      category: 'Healthy',
      trending: false,
      likes: 856,
    },
    {
      id: 3,
      title: 'Grilled Salmon with Herbs',
      cookTime: '25 min',
      rating: 4.8,
      reviews: 267,
      servings: 3,
      category: 'Seafood',
      trending: true,
      likes: 1567,
    },
    {
      id: 4,
      title: 'Artisan Sourdough Bread',
      cookTime: '4 hours',
      rating: 4.6,
      reviews: 445,
      servings: 8,
      category: 'Baking',
      trending: false,
      likes: 2341,
    },
    {
      id: 5,
      title: 'Tropical Smoothie Bowl',
      cookTime: '5 min',
      rating: 4.8,
      reviews: 156,
      servings: 1,
      category: 'Healthy',
      trending: true,
      likes: 789,
    },
    {
      id: 6,
      title: 'Roasted Vegetable Medley',
      cookTime: '35 min',
      rating: 4.5,
      reviews: 123,
      servings: 6,
      category: 'Vegetarian',
      trending: false,
      likes: 567,
    },
  ];

  const handleViewRecipe = (recipeId: number) => {
    console.log('View popular recipe clicked:', recipeId);
  };

  const handleLike = (recipeId: number) => {
    console.log('Recipe liked:', recipeId);
  };

  return (
    <section className="py-16 bg-card">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-2 mb-4">
            <TrendingUp className="h-6 w-6 text-primary" />
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground">
              Trending Now
            </h2>
          </div>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Discover the most popular recipes loved by our community. These dishes are 
            currently trending and getting rave reviews from home cooks worldwide.
          </p>
        </div>

        {/* Main Featured Image */}
        <div className="mb-12">
          <img 
            src={popularImage} 
            alt="Grid of popular recipe dishes" 
            className="w-full h-64 sm:h-80 object-cover rounded-lg shadow-lg"
          />
        </div>

        {/* Popular Recipes Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {popularRecipes.map((recipe) => (
            <Card key={recipe.id} className="group hover-elevate transition-all duration-300">
              <CardContent className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <Badge variant="secondary" className="bg-primary/10 text-primary">
                      {recipe.category}
                    </Badge>
                    {recipe.trending && (
                      <Badge className="bg-destructive text-destructive-foreground text-xs">
                        <TrendingUp className="h-3 w-3 mr-1" />
                        Hot
                      </Badge>
                    )}
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => handleLike(recipe.id)}
                    className="text-muted-foreground hover:text-destructive"
                    data-testid={`button-like-${recipe.id}`}
                  >
                    <Heart className="h-4 w-4" />
                  </Button>
                </div>

                <h3 className="text-xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors">
                  {recipe.title}
                </h3>

                {/* Recipe Stats */}
                <div className="flex items-center gap-4 mb-4 text-sm text-muted-foreground">
                  <div className="flex items-center gap-1" data-testid={`popular-time-${recipe.id}`}>
                    <Clock className="h-4 w-4" />
                    <span>{recipe.cookTime}</span>
                  </div>
                  <div className="flex items-center gap-1" data-testid={`popular-servings-${recipe.id}`}>
                    <Users className="h-4 w-4" />
                    <span>{recipe.servings}</span>
                  </div>
                </div>

                {/* Rating and Likes */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <div className="flex items-center">
                      <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                      <span className="ml-1 text-sm font-medium">{recipe.rating}</span>
                    </div>
                    <span className="text-sm text-muted-foreground">
                      ({recipe.reviews})
                    </span>
                  </div>
                  <div className="flex items-center gap-1 text-sm text-muted-foreground">
                    <Heart className="h-4 w-4" />
                    <span>{recipe.likes}</span>
                  </div>
                </div>

                {/* Action Button */}
                <Button 
                  className="w-full"
                  onClick={() => handleViewRecipe(recipe.id)}
                  data-testid={`button-view-popular-${recipe.id}`}
                >
                  View Recipe
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* View More Button */}
        <div className="text-center">
          <Button 
            variant="outline" 
            size="lg"
            onClick={() => console.log('View More Trending clicked')}
            data-testid="button-view-more-trending"
          >
            View More Trending Recipes
          </Button>
        </div>
      </div>
    </section>
  );
}