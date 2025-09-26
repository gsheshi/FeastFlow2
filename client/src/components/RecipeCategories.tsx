import { Card, CardContent } from '@/components/ui/card';
import { 
  Pizza, 
  Salad, 
  Coffee, 
  Cake, 
  Fish, 
  Soup,
  IceCream,
  Cookie,
  Sandwich,
  Beef,
  Drumstick,
  Apple
} from 'lucide-react';

export default function RecipeCategories() {
  //TODO: remove mock functionality
  const categories = [
    {
      id: 1,
      name: 'Italian',
      icon: Pizza,
      count: 1250,
      color: 'bg-red-100 text-red-600',
    },
    {
      id: 2,
      name: 'Healthy',
      icon: Salad,
      count: 890,
      color: 'bg-green-100 text-green-600',
    },
    {
      id: 3,
      name: 'Beverages',
      icon: Coffee,
      count: 456,
      color: 'bg-amber-100 text-amber-600',
    },
    {
      id: 4,
      name: 'Desserts',
      icon: Cake,
      count: 678,
      color: 'bg-pink-100 text-pink-600',
    },
    {
      id: 5,
      name: 'Seafood',
      icon: Fish,
      count: 345,
      color: 'bg-blue-100 text-blue-600',
    },
    {
      id: 6,
      name: 'Soups',
      icon: Soup,
      count: 234,
      color: 'bg-orange-100 text-orange-600',
    },
    {
      id: 7,
      name: 'Frozen',
      icon: IceCream,
      count: 123,
      color: 'bg-cyan-100 text-cyan-600',
    },
    {
      id: 8,
      name: 'Snacks',
      icon: Cookie,
      count: 567,
      color: 'bg-yellow-100 text-yellow-600',
    },
    {
      id: 9,
      name: 'Sandwiches',
      icon: Sandwich,
      count: 789,
      color: 'bg-purple-100 text-purple-600',
    },
    {
      id: 10,
      name: 'Meat',
      icon: Beef,
      count: 432,
      color: 'bg-red-100 text-red-700',
    },
    {
      id: 11,
      name: 'Poultry',
      icon: Drumstick,
      count: 654,
      color: 'bg-orange-100 text-orange-700',
    },
    {
      id: 12,
      name: 'Fruits',
      icon: Apple,
      count: 321,
      color: 'bg-rose-100 text-rose-600',
    },
  ];

  const handleCategoryClick = (categoryId: number, categoryName: string) => {
    console.log('Category clicked:', categoryId, categoryName);
  };

  return (
    <section id="categories" className="py-16 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
            Browse by Category
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Explore our diverse collection of recipes organized by cuisine type, 
            cooking method, and dietary preferences.
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {categories.map((category) => (
            <Card 
              key={category.id} 
              className="group cursor-pointer hover-elevate transition-all duration-300 border-border hover:border-primary/20"
              onClick={() => handleCategoryClick(category.id, category.name)}
              data-testid={`category-${category.name.toLowerCase()}`}
            >
              <CardContent className="p-6 text-center">
                <div className="flex justify-center mb-3">
                  <div className={`p-3 rounded-full transition-colors group-hover:scale-110 ${category.color}`}>
                    <category.icon className="h-6 w-6" />
                  </div>
                </div>
                <h3 className="font-semibold text-foreground mb-1 group-hover:text-primary transition-colors">
                  {category.name}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {category.count} recipes
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Popular Tags */}
        <div className="mt-12 text-center">
          <h3 className="text-xl font-semibold text-foreground mb-6">Popular Tags</h3>
          <div className="flex flex-wrap justify-center gap-3">
            {[
              'Quick & Easy', 'Vegetarian', 'Gluten Free', 'Low Carb', 
              'Mediterranean', 'Asian Fusion', 'Comfort Food', 'One Pot'
            ].map((tag) => (
              <button
                key={tag}
                className="px-4 py-2 bg-muted hover:bg-primary hover:text-primary-foreground text-muted-foreground rounded-full text-sm font-medium transition-colors hover-elevate"
                onClick={() => console.log('Tag clicked:', tag)}
                data-testid={`tag-${tag.toLowerCase().replace(/\s+/g, '-')}`}
              >
                {tag}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}