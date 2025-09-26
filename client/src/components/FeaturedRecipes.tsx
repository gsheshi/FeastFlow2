import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Clock, Star, Users, Bookmark } from 'lucide-react';
import featuredImage from '@assets/generated_images/Featured_recipe_collection_photos_47f99599.png';

export default function FeaturedRecipes() {
  //TODO: remove mock functionality
  const featuredRecipes = [
    {
      id: 1,
      title: 'Artisanal Margherita Pizza',
      description: 'Classic Italian pizza with fresh mozzarella, tomatoes, and basil',
      cookTime: '25 min',
      difficulty: 'Medium',
      rating: 4.8,
      reviews: 234,
      servings: 4,
      category: 'Italian',
      isBookmarked: false,
    },
    {
      id: 2,
      title: 'Rainbow Buddha Bowl',
      description: 'Nutritious bowl with quinoa, roasted vegetables, and tahini dressing',
      cookTime: '20 min',
      difficulty: 'Easy',
      rating: 4.9,
      reviews: 156,
      servings: 2,
      category: 'Healthy',
      isBookmarked: true,
    },
    {
      id: 3,
      title: 'Chocolate Berry Tart',
      description: 'Decadent dessert with dark chocolate ganache and fresh berries',
      cookTime: '45 min',
      difficulty: 'Hard',
      rating: 4.7,
      reviews: 89,
      servings: 8,
      category: 'Dessert',
      isBookmarked: false,
    },
  ];

  const handleViewRecipe = (recipeId: number) => {
    console.log('View recipe clicked:', recipeId);
  };

  const handleBookmark = (recipeId: number) => {
    console.log('Bookmark toggled for recipe:', recipeId);
  };

  return (
    <section id="recipes" className="py-16 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
            Featured Recipes
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Discover our handpicked collection of delicious recipes, carefully selected 
            by our community of passionate home cooks and professional chefs.
          </p>
        </div>

        {/* Featured Image */}
        <div className="mb-12">
          <img 
            src={featuredImage} 
            alt="Collection of featured recipes" 
            className="w-full h-64 sm:h-80 object-cover rounded-lg shadow-lg"
          />
        </div>

        {/* Recipe Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {featuredRecipes.map((recipe) => (
            <Card key={recipe.id} className="group hover-elevate transition-all duration-300">
              <CardContent className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <Badge variant="secondary" className="bg-primary/10 text-primary">
                    {recipe.category}
                  </Badge>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => handleBookmark(recipe.id)}
                    className={recipe.isBookmarked ? 'text-primary' : 'text-muted-foreground'}
                    data-testid={`button-bookmark-${recipe.id}`}
                  >
                    <Bookmark className={`h-4 w-4 ${recipe.isBookmarked ? 'fill-current' : ''}`} />
                  </Button>
                </div>

                <h3 className="text-xl font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                  {recipe.title}
                </h3>
                <p className="text-muted-foreground mb-4 line-clamp-2">
                  {recipe.description}
                </p>

                {/* Recipe Stats */}
                <div className="flex items-center gap-4 mb-4 text-sm text-muted-foreground">
                  <div className="flex items-center gap-1" data-testid={`recipe-time-${recipe.id}`}>
                    <Clock className="h-4 w-4" />
                    <span>{recipe.cookTime}</span>
                  </div>
                  <div className="flex items-center gap-1" data-testid={`recipe-servings-${recipe.id}`}>
                    <Users className="h-4 w-4" />
                    <span>{recipe.servings}</span>
                  </div>
                  <Badge 
                    variant={recipe.difficulty === 'Easy' ? 'default' : recipe.difficulty === 'Medium' ? 'secondary' : 'destructive'}
                    className="text-xs"
                  >
                    {recipe.difficulty}
                  </Badge>
                </div>

                {/* Rating */}
                <div className="flex items-center gap-2 mb-4">
                  <div className="flex items-center">
                    <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    <span className="ml-1 text-sm font-medium">{recipe.rating}</span>
                  </div>
                  <span className="text-sm text-muted-foreground">
                    ({recipe.reviews} reviews)
                  </span>
                </div>

                {/* Action Button */}
                <Button 
                  className="w-full"
                  onClick={() => handleViewRecipe(recipe.id)}
                  data-testid={`button-view-recipe-${recipe.id}`}
                >
                  View Recipe
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center">
          <Button 
            variant="outline" 
            size="lg"
            onClick={() => console.log('View All Recipes clicked')}
            data-testid="button-view-all-recipes"
          >
            View All Recipes
          </Button>
        </div>
      </div>
    </section>
  );
}