import { ChefHat, Facebook, Twitter, Instagram, Youtube, Mail, MapPin, Phone } from 'lucide-react';

export default function Footer() {
  //TODO: remove mock functionality
  const footerLinks = {
    recipes: [
      { name: 'All Recipes', href: '#' },
      { name: 'Quick & Easy', href: '#' },
      { name: 'Healthy Options', href: '#' },
      { name: 'Desserts', href: '#' },
      { name: 'Vegetarian', href: '#' },
    ],
    categories: [
      { name: 'Italian', href: '#' },
      { name: 'Asian', href: '#' },
      { name: 'Mediterranean', href: '#' },
      { name: 'Mexican', href: '#' },
      { name: 'American', href: '#' },
    ],
    company: [
      { name: 'About Us', href: '#' },
      { name: 'Our Chefs', href: '#' },
      { name: 'Careers', href: '#' },
      { name: 'Press', href: '#' },
      { name: 'Contact', href: '#' },
    ],
    support: [
      { name: 'Help Center', href: '#' },
      { name: 'Privacy Policy', href: '#' },
      { name: 'Terms of Service', href: '#' },
      { name: 'Cookie Policy', href: '#' },
      { name: 'Site Map', href: '#' },
    ],
  };

  const socialLinks = [
    { name: 'Facebook', icon: Facebook, href: '#' },
    { name: 'Twitter', icon: Twitter, href: '#' },
    { name: 'Instagram', icon: Instagram, href: '#' },
    { name: 'YouTube', icon: Youtube, href: '#' },
  ];

  const handleLinkClick = (linkName: string) => {
    console.log('Footer link clicked:', linkName);
  };

  return (
    <footer className="bg-card border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer Content */}
        <div className="py-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8">
            {/* Brand Section */}
            <div className="lg:col-span-2">
              <div className="flex items-center gap-2 mb-4">
                <ChefHat className="h-8 w-8 text-primary" />
                <span className="text-xl font-bold text-foreground">
                  FoodieLand
                </span>
              </div>
              <p className="text-muted-foreground mb-6 max-w-sm">
                Discover amazing recipes, connect with fellow food lovers, and 
                embark on a culinary journey that celebrates the joy of cooking.
              </p>
              
              {/* Contact Info */}
              <div className="space-y-3 text-sm text-muted-foreground">
                <div className="flex items-center gap-2">
                  <MapPin className="h-4 w-4" />
                  <span>123 Culinary Street, Food City, FC 12345</span>
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="h-4 w-4" />
                  <span>+1 (555) 123-4567</span>
                </div>
                <div className="flex items-center gap-2">
                  <Mail className="h-4 w-4" />
                  <span>hello@foodieland.com</span>
                </div>
              </div>
            </div>

            {/* Recipes Links */}
            <div>
              <h3 className="font-semibold text-foreground mb-4">Recipes</h3>
              <ul className="space-y-3">
                {footerLinks.recipes.map((link) => (
                  <li key={link.name}>
                    <a
                      href={link.href}
                      className="text-muted-foreground hover:text-primary transition-colors cursor-pointer"
                      onClick={() => handleLinkClick(link.name)}
                      data-testid={`footer-link-${link.name.toLowerCase().replace(/\s+/g, '-')}`}
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Categories Links */}
            <div>
              <h3 className="font-semibold text-foreground mb-4">Categories</h3>
              <ul className="space-y-3">
                {footerLinks.categories.map((link) => (
                  <li key={link.name}>
                    <a
                      href={link.href}
                      className="text-muted-foreground hover:text-primary transition-colors cursor-pointer"
                      onClick={() => handleLinkClick(link.name)}
                      data-testid={`footer-category-${link.name.toLowerCase()}`}
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Company Links */}
            <div>
              <h3 className="font-semibold text-foreground mb-4">Company</h3>
              <ul className="space-y-3">
                {footerLinks.company.map((link) => (
                  <li key={link.name}>
                    <a
                      href={link.href}
                      className="text-muted-foreground hover:text-primary transition-colors cursor-pointer"
                      onClick={() => handleLinkClick(link.name)}
                      data-testid={`footer-company-${link.name.toLowerCase().replace(/\s+/g, '-')}`}
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Support Links */}
            <div>
              <h3 className="font-semibold text-foreground mb-4">Support</h3>
              <ul className="space-y-3">
                {footerLinks.support.map((link) => (
                  <li key={link.name}>
                    <a
                      href={link.href}
                      className="text-muted-foreground hover:text-primary transition-colors cursor-pointer"
                      onClick={() => handleLinkClick(link.name)}
                      data-testid={`footer-support-${link.name.toLowerCase().replace(/\s+/g, '-')}`}
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="py-6 border-t border-border">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            {/* Copyright */}
            <div className="text-sm text-muted-foreground">
              © 2025 FoodieLand. All rights reserved.
            </div>

            {/* Social Links */}
            <div className="flex items-center gap-4">
              <span className="text-sm text-muted-foreground hidden sm:block">
                Follow us:
              </span>
              <div className="flex items-center gap-3">
                {socialLinks.map((social) => (
                  <a
                    key={social.name}
                    href={social.href}
                    className="p-2 text-muted-foreground hover:text-primary hover:bg-primary/10 rounded-full transition-colors"
                    onClick={() => handleLinkClick(`${social.name} social`)}
                    data-testid={`social-${social.name.toLowerCase()}`}
                    aria-label={social.name}
                  >
                    <social.icon className="h-5 w-5" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}