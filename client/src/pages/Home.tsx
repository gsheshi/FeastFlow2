import Navigation from '@/components/Navigation';
import HeroSection from '@/components/HeroSection';
import FeaturedRecipes from '@/components/FeaturedRecipes';
import AboutSection from '@/components/AboutSection';
import RecipeCategories from '@/components/RecipeCategories';
import PopularRecipes from '@/components/PopularRecipes';
import NewsletterSection from '@/components/NewsletterSection';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main>
        <HeroSection />
        <FeaturedRecipes />
        <AboutSection />
        <RecipeCategories />
        <PopularRecipes />
        <NewsletterSection />
      </main>
      <Footer />
    </div>
  );
}