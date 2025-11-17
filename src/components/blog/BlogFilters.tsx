import { useState } from 'react';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Search, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/contexts/LanguageContext';

interface BlogFiltersProps {
  onCategoryChange: (category: string) => void;
  onSearchChange: (search: string) => void;
  selectedCategory: string;
  searchTerm: string;
}

const categories = [
  'Inbound Marketing',
  'Outbound Marketing',
  'Redes Sociais',
  'SEO & Sites',
  'Atendimento & Chatbot',
  'Design & Branding',
];

export const BlogFilters = ({
  onCategoryChange,
  onSearchChange,
  selectedCategory,
  searchTerm,
}: BlogFiltersProps) => {
  const { t } = useLanguage();
  const [localSearch, setLocalSearch] = useState(searchTerm);

  const handleSearchChange = (value: string) => {
    setLocalSearch(value);
    // Debounce search
    setTimeout(() => onSearchChange(value), 300);
  };

  const clearFilters = () => {
    onCategoryChange('');
    onSearchChange('');
    setLocalSearch('');
  };

  return (
    <div className="space-y-6">
      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input
          placeholder={t('blog.search')}
          value={localSearch}
          onChange={(e) => handleSearchChange(e.target.value)}
          className="pl-10"
        />
      </div>

      {/* Categories */}
      <div>
        <h3 className="font-semibold mb-3">{t('blog.categories')}</h3>
        <div className="flex flex-wrap gap-2">
          <Badge
            variant={selectedCategory === '' ? 'default' : 'outline'}
            className="cursor-pointer"
            onClick={() => onCategoryChange('')}
          >
            {t('blog.allCategories')}
          </Badge>
          {categories.map((category) => (
            <Badge
              key={category}
              variant={selectedCategory === category ? 'default' : 'outline'}
              className="cursor-pointer"
              onClick={() => onCategoryChange(category)}
            >
              {category}
            </Badge>
          ))}
        </div>
      </div>

      {/* Clear Filters */}
      {(selectedCategory || searchTerm) && (
        <Button variant="ghost" size="sm" onClick={clearFilters}>
          <X className="h-4 w-4 mr-2" />
          {t('blog.clearFilters')}
        </Button>
      )}
    </div>
  );
};
