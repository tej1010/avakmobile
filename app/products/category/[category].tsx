import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  FlatList,
  SafeAreaView,
  Modal,
  TextInput,
  Dimensions,
} from 'react-native';
import { ArrowLeft, Filter, Search, SlidersHorizontal, Star, Heart, ShoppingCart, Grid3x3, List, X, ChevronDown } from 'lucide-react-native';
import { router, useLocalSearchParams } from 'expo-router';

const { width } = Dimensions.get('window');

const products = [
  {
    id: '1',
    name: 'Premium Wireless Headphones',
    brand: 'AudioTech',
    price: 2999,
    originalPrice: 4999,
    discount: 40,
    rating: 4.5,
    reviews: 234,
    image: 'https://images.pexels.com/photos/3394650/pexels-photo-3394650.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop',
    coins: 150,
    category: 'electronics',
    colors: ['Black', 'White', 'Blue'],
    sizes: [],
    inStock: true,
    fastDelivery: true,
    tags: ['Bestseller', 'Premium'],
    isNew: false,
    freeDelivery: true,
    returnDays: 7,
  },
  {
    id: '2',
    name: 'Cotton Casual T-Shirt',
    brand: 'StyleCo',
    price: 599,
    originalPrice: 999,
    discount: 40,
    rating: 4.2,
    reviews: 89,
    image: 'https://images.pexels.com/photos/8532616/pexels-photo-8532616.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop',
    coins: 30,
    category: 'fashion',
    colors: ['Red', 'Blue', 'Green', 'Black'],
    sizes: ['S', 'M', 'L', 'XL'],
    inStock: true,
    fastDelivery: false,
    tags: ['Trending'],
    isNew: true,
    freeDelivery: false,
    returnDays: 15,
  },
  {
    id: '3',
    name: 'Smart Fitness Watch',
    brand: 'FitTech',
    price: 12999,
    originalPrice: 15999,
    discount: 19,
    rating: 4.3,
    reviews: 456,
    image: 'https://images.pexels.com/photos/393047/pexels-photo-393047.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop',
    coins: 650,
    category: 'electronics',
    colors: ['Black', 'Silver', 'Rose Gold'],
    sizes: [],
    inStock: true,
    fastDelivery: true,
    tags: ['New Launch', 'Premium'],
    isNew: true,
    freeDelivery: true,
    returnDays: 10,
  },
  {
    id: '4',
    name: 'Running Sports Shoes',
    brand: 'SportMax',
    price: 3499,
    originalPrice: 5999,
    discount: 42,
    rating: 4.6,
    reviews: 178,
    image: 'https://images.pexels.com/photos/2529148/pexels-photo-2529148.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop',
    coins: 175,
    category: 'fashion',
    colors: ['White', 'Black', 'Blue'],
    sizes: ['6', '7', '8', '9', '10'],
    inStock: false,
    fastDelivery: true,
    tags: ['Bestseller'],
    isNew: false,
    freeDelivery: true,
    returnDays: 30,
  },
  {
    id: '5',
    name: 'Leather Wallet',
    brand: 'LeatherCraft',
    price: 899,
    originalPrice: 1299,
    discount: 31,
    rating: 4.4,
    reviews: 67,
    image: 'https://images.pexels.com/photos/1152077/pexels-photo-1152077.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop',
    coins: 45,
    category: 'fashion',
    colors: ['Brown', 'Black'],
    sizes: [],
    inStock: true,
    fastDelivery: false,
    tags: ['Premium'],
    isNew: false,
    freeDelivery: false,
    returnDays: 7,
  },
  {
    id: '6',
    name: 'Bluetooth Speaker',
    brand: 'SoundWave',
    price: 1999,
    originalPrice: 2999,
    discount: 33,
    rating: 4.1,
    reviews: 123,
    image: 'https://images.pexels.com/photos/1649771/pexels-photo-1649771.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop',
    coins: 100,
    category: 'electronics',
    colors: ['Black', 'Red', 'Blue'],
    sizes: [],
    inStock: true,
    fastDelivery: true,
    tags: ['Trending'],
    isNew: false,
    freeDelivery: true,
    returnDays: 15,
  },
];

const sortOptions = [
  { id: 'popularity', label: 'Popularity' },
  { id: 'relevance', label: 'Relevance' },
  { id: 'price_low', label: 'Price: Low to High' },
  { id: 'price_high', label: 'Price: High to Low' },
  { id: 'rating', label: 'Customer Rating' },
  { id: 'newest', label: 'Newest First' },
  { id: 'discount', label: 'Discount: High to Low' },
];

const priceRanges = [
  { id: 'under_500', label: 'Under ₹500', min: 0, max: 500 },
  { id: '500_1000', label: '₹500 - ₹1000', min: 500, max: 1000 },
  { id: '1000_5000', label: '₹1000 - ₹5000', min: 1000, max: 5000 },
  { id: '5000_10000', label: '₹5000 - ₹10000', min: 5000, max: 10000 },
  { id: 'above_10000', label: 'Above ₹10000', min: 10000, max: 999999 },
];

const discountRanges = [
  { id: 'above_50', label: '50% or more' },
  { id: '40_50', label: '40% - 50%' },
  { id: '30_40', label: '30% - 40%' },
  { id: '20_30', label: '20% - 30%' },
  { id: '10_20', label: '10% - 20%' },
];

export default function CategoryProductsScreen() {
  const { category } = useLocalSearchParams();
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('popularity');
  const [showFilters, setShowFilters] = useState(false);
  const [showSort, setShowSort] = useState(false);
  const [selectedPriceRange, setSelectedPriceRange] = useState<string | null>(null);
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
  const [selectedRating, setSelectedRating] = useState<number | null>(null);
  const [selectedDiscount, setSelectedDiscount] = useState<string | null>(null);
  const [showOnlyInStock, setShowOnlyInStock] = useState(false);
  const [showOnlyFreeDelivery, setShowOnlyFreeDelivery] = useState(false);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [recentlyViewed, setRecentlyViewed] = useState<string[]>([]);

  // Enhanced filtering logic
  const categoryProducts = products.filter(product => {
    // Category filter
    if (product.category !== category) return false;
    
    // Search filter
    if (searchQuery !== '' && 
        !product.name.toLowerCase().includes(searchQuery.toLowerCase()) &&
        !product.brand.toLowerCase().includes(searchQuery.toLowerCase()) &&
        !product.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()))) {
      return false;
    }
    
    // Price range filter
    if (selectedPriceRange) {
      const range = priceRanges.find(r => r.id === selectedPriceRange);
      if (range && (product.price < range.min || product.price > range.max)) {
        return false;
      }
    }
    
    // Brand filter
    if (selectedBrands.length > 0 && !selectedBrands.includes(product.brand)) {
      return false;
    }
    
    // Rating filter
    if (selectedRating && product.rating < selectedRating) {
      return false;
    }
    
    // Discount filter
    if (selectedDiscount) {
      const discountRange = discountRanges.find(d => d.id === selectedDiscount);
      if (discountRange) {
        if (discountRange.id === 'above_50' && product.discount < 50) return false;
        if (discountRange.id === '40_50' && (product.discount < 40 || product.discount >= 50)) return false;
        if (discountRange.id === '30_40' && (product.discount < 30 || product.discount >= 40)) return false;
        if (discountRange.id === '20_30' && (product.discount < 20 || product.discount >= 30)) return false;
        if (discountRange.id === '10_20' && (product.discount < 10 || product.discount >= 20)) return false;
      }
    }
    
    // Stock filter
    if (showOnlyInStock && !product.inStock) return false;
    
    // Free delivery filter
    if (showOnlyFreeDelivery && !product.freeDelivery) return false;
    
    return true;
  });
  
  // Enhanced sorting logic
  const sortedProducts = [...categoryProducts].sort((a, b) => {
    switch (sortBy) {
      case 'price_low':
        return a.price - b.price;
      case 'price_high':
        return b.price - a.price;
      case 'rating':
        return b.rating - a.rating;
      case 'newest':
        return b.isNew ? 1 : -1;
      case 'discount':
        return b.discount - a.discount;
      case 'relevance':
        // Simple relevance based on search query match
        if (searchQuery) {
          const aMatch = a.name.toLowerCase().includes(searchQuery.toLowerCase()) ? 1 : 0;
          const bMatch = b.name.toLowerCase().includes(searchQuery.toLowerCase()) ? 1 : 0;
          return bMatch - aMatch;
        }
        return 0;
      default: // popularity
        return b.reviews - a.reviews;
    }
  });

  const brands = [...new Set(categoryProducts.map(p => p.brand))];

  const toggleWishlist = (productId: string) => {
    setWishlist(prev => 
      prev.includes(productId) 
        ? prev.filter(id => id !== productId)
        : [...prev, productId]
    );
  };

  const addToRecentlyViewed = (productId: string) => {
    setRecentlyViewed(prev => {
      const filtered = prev.filter(id => id !== productId);
      return [productId, ...filtered].slice(0, 10); // Keep last 10 viewed
    });
  };

  const renderGridProduct = ({ item }: { item: any }) => (
    <TouchableOpacity 
      style={styles.productCard}
      onPress={() => {
        addToRecentlyViewed(item.id);
        router.push(`/products/${item.id}`);
      }}
    >
      <View style={styles.productImageContainer}>
        <Image source={{ uri: item.image }} style={styles.productImage} />
        <TouchableOpacity 
          style={styles.wishlistIcon}
          onPress={() => toggleWishlist(item.id)}
        >
          <Heart 
            size={20} 
            color={wishlist.includes(item.id) ? "#EF4444" : "#666"} 
            fill={wishlist.includes(item.id) ? "#EF4444" : "none"}
          />
        </TouchableOpacity>
        {item.discount > 0 && (
          <View style={styles.discountBadge}>
            <Text style={styles.discountText}>{item.discount}% OFF</Text>
          </View>
        )}
        {item.isNew && (
          <View style={styles.newBadge}>
            <Text style={styles.newText}>NEW</Text>
          </View>
        )}
        {item.tags.includes('Bestseller') && (
          <View style={styles.bestsellerBadge}>
            <Text style={styles.bestsellerText}>Bestseller</Text>
          </View>
        )}
        {!item.inStock && (
          <View style={styles.outOfStockOverlay}>
            <Text style={styles.outOfStockText}>Out of Stock</Text>
          </View>
        )}
      </View>
      
      <View style={styles.productInfo}>
        <Text style={styles.brandName}>{item.brand}</Text>
        <Text style={styles.productName} numberOfLines={2}>{item.name}</Text>
        
        <View style={styles.ratingContainer}>
          <Star size={14} color="#FFD700" fill="#FFD700" />
          <Text style={styles.rating}>{item.rating}</Text>
          <Text style={styles.reviews}>({item.reviews})</Text>
        </View>
        
        <View style={styles.priceContainer}>
          <Text style={styles.price}>₹{item.price}</Text>
          {item.originalPrice > item.price && (
            <Text style={styles.originalPrice}>₹{item.originalPrice}</Text>
          )}
        </View>
        
        <View style={styles.productFooter}>
          <View style={styles.coinsContainer}>
            <Text style={styles.coinsText}>+{item.coins} coins</Text>
          </View>
          {item.freeDelivery && (
            <Text style={styles.freeDelivery}>Free Delivery</Text>
          )}
        </View>
        
        {item.colors.length > 0 && (
          <View style={styles.colorsContainer}>
            {item.colors.slice(0, 4).map((color, index) => (
              <View key={index} style={[styles.colorDot, { backgroundColor: color.toLowerCase() }]} />
            ))}
            {item.colors.length > 4 && (
              <Text style={styles.moreColors}>+{item.colors.length - 4}</Text>
            )}
          </View>
        )}
        
        <View style={styles.deliveryInfo}>
          <Text style={styles.returnPolicy}>{item.returnDays} days return</Text>
        </View>
      </View>
    </TouchableOpacity>
  );

  const renderListProduct = ({ item }: { item: any }) => (
    <TouchableOpacity 
      style={styles.listProductCard}
      onPress={() => {
        addToRecentlyViewed(item.id);
        router.push(`/products/${item.id}`);
      }}
    >
      <View style={styles.listImageContainer}>
        <Image source={{ uri: item.image }} style={styles.listProductImage} />
        {item.discount > 0 && (
          <View style={styles.listDiscountBadge}>
            <Text style={styles.discountText}>{item.discount}% OFF</Text>
          </View>
        )}
        {item.isNew && (
          <View style={styles.listNewBadge}>
            <Text style={styles.newText}>NEW</Text>
          </View>
        )}
      </View>
      
      <View style={styles.listProductInfo}>
        <View style={styles.listProductHeader}>
          <Text style={styles.listBrandName}>{item.brand}</Text>
          <TouchableOpacity onPress={() => toggleWishlist(item.id)}>
            <Heart 
              size={20} 
              color={wishlist.includes(item.id) ? "#EF4444" : "#666"} 
              fill={wishlist.includes(item.id) ? "#EF4444" : "none"}
            />
          </TouchableOpacity>
        </View>
        
        <Text style={styles.listProductName} numberOfLines={2}>{item.name}</Text>
        
        <View style={styles.listRatingContainer}>
          <Star size={14} color="#FFD700" fill="#FFD700" />
          <Text style={styles.rating}>{item.rating}</Text>
          <Text style={styles.reviews}>({item.reviews})</Text>
          {item.tags.includes('Bestseller') && (
            <View style={styles.listBestsellerBadge}>
              <Text style={styles.listBestsellerText}>Bestseller</Text>
            </View>
          )}
        </View>
        
        <View style={styles.listPriceContainer}>
          <Text style={styles.listPrice}>₹{item.price}</Text>
          {item.originalPrice > item.price && (
            <Text style={styles.listOriginalPrice}>₹{item.originalPrice}</Text>
          )}
          <Text style={styles.listSavings}>Save ₹{item.originalPrice - item.price}</Text>
        </View>
        
        <View style={styles.listProductFeatures}>
          <View style={styles.listCoinsContainer}>
            <Text style={styles.coinsText}>+{item.coins} coins</Text>
          </View>
          {item.freeDelivery && (
            <Text style={styles.listFreeDelivery}>Free Delivery</Text>
          )}
          {item.fastDelivery && (
            <Text style={styles.listFastDelivery}>Fast Delivery</Text>
          )}
        </View>
        
        {!item.inStock && (
          <Text style={styles.listOutOfStock}>Out of Stock</Text>
        )}
      </View>
    </TouchableOpacity>
  );

  const FilterModal = () => (
    <Modal visible={showFilters} animationType="slide" transparent>
      <View style={styles.modalOverlay}>
        <View style={styles.filterModal}>
          <View style={styles.filterHeader}>
            <Text style={styles.filterTitle}>Filters</Text>
            <TouchableOpacity onPress={() => setShowFilters(false)}>
              <X size={24} color="#6B7280" />
            </TouchableOpacity>
          </View>
          
          <ScrollView style={styles.filterContent}>
            {/* Price Range */}
            <View style={styles.filterSection}>
              <Text style={styles.filterSectionTitle}>Price Range</Text>
              {priceRanges.map(range => (
                <TouchableOpacity
                  key={range.id}
                  style={styles.filterOption}
                  onPress={() => setSelectedPriceRange(
                    selectedPriceRange === range.id ? null : range.id
                  )}
                >
                  <View style={[
                    styles.checkbox,
                    selectedPriceRange === range.id && styles.checkedBox
                  ]} />
                  <Text style={styles.filterOptionText}>{range.label}</Text>
                </TouchableOpacity>
              ))}
            </View>
            
            {/* Discount Range */}
            <View style={styles.filterSection}>
              <Text style={styles.filterSectionTitle}>Discount</Text>
              {discountRanges.map(discount => (
                <TouchableOpacity
                  key={discount.id}
                  style={styles.filterOption}
                  onPress={() => setSelectedDiscount(
                    selectedDiscount === discount.id ? null : discount.id
                  )}
                >
                  <View style={[
                    styles.checkbox,
                    selectedDiscount === discount.id && styles.checkedBox
                  ]} />
                  <Text style={styles.filterOptionText}>{discount.label}</Text>
                </TouchableOpacity>
              ))}
            </View>
            
            {/* Brands */}
            <View style={styles.filterSection}>
              <Text style={styles.filterSectionTitle}>Brand</Text>
              {brands.map(brand => (
                <TouchableOpacity
                  key={brand}
                  style={styles.filterOption}
                  onPress={() => setSelectedBrands(prev =>
                    prev.includes(brand)
                      ? prev.filter(b => b !== brand)
                      : [...prev, brand]
                  )}
                >
                  <View style={[
                    styles.checkbox,
                    selectedBrands.includes(brand) && styles.checkedBox
                  ]} />
                  <Text style={styles.filterOptionText}>{brand}</Text>
                </TouchableOpacity>
              ))}
            </View>
            
            {/* Rating */}
            <View style={styles.filterSection}>
              <Text style={styles.filterSectionTitle}>Customer Rating</Text>
              {[4, 3, 2, 1].map(rating => (
                <TouchableOpacity
                  key={rating}
                  style={styles.filterOption}
                  onPress={() => setSelectedRating(
                    selectedRating === rating ? null : rating
                  )}
                >
                  <View style={[
                    styles.checkbox,
                    selectedRating === rating && styles.checkedBox
                  ]} />
                  <View style={styles.ratingOption}>
                    <Star size={16} color="#FFD700" fill="#FFD700" />
                    <Text style={styles.filterOptionText}>{rating} & above</Text>
                  </View>
                </TouchableOpacity>
              ))}
            </View>
            
            {/* Additional Filters */}
            <View style={styles.filterSection}>
              <Text style={styles.filterSectionTitle}>Availability & Delivery</Text>
              
              <TouchableOpacity
                style={styles.filterOption}
                onPress={() => setShowOnlyInStock(!showOnlyInStock)}
              >
                <View style={[
                  styles.checkbox,
                  showOnlyInStock && styles.checkedBox
                ]} />
                <Text style={styles.filterOptionText}>In Stock Only</Text>
              </TouchableOpacity>
              
              <TouchableOpacity
                style={styles.filterOption}
                onPress={() => setShowOnlyFreeDelivery(!showOnlyFreeDelivery)}
              >
                <View style={[
                  styles.checkbox,
                  showOnlyFreeDelivery && styles.checkedBox
                ]} />
                <Text style={styles.filterOptionText}>Free Delivery</Text>
              </TouchableOpacity>
            </View>
          </ScrollView>
          
          <View style={styles.filterActions}>
            <TouchableOpacity 
              style={styles.clearButton}
              onPress={() => {
                setSelectedPriceRange(null);
                setSelectedDiscount(null);
                setSelectedBrands([]);
                setSelectedRating(null);
                setShowOnlyInStock(false);
                setShowOnlyFreeDelivery(false);
              }}
            >
              <Text style={styles.clearButtonText}>Clear All</Text>
            </TouchableOpacity>
            <TouchableOpacity 
              style={styles.applyButton}
              onPress={() => setShowFilters(false)}
            >
              <Text style={styles.applyButtonText}>Apply Filters</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );

  const SortModal = () => (
    <Modal visible={showSort} animationType="slide" transparent>
      <View style={styles.modalOverlay}>
        <View style={styles.sortModal}>
          <View style={styles.sortHeader}>
            <Text style={styles.sortTitle}>Sort By</Text>
            <TouchableOpacity onPress={() => setShowSort(false)}>
              <X size={24} color="#6B7280" />
            </TouchableOpacity>
          </View>
          
          {sortOptions.map(option => (
            <TouchableOpacity
              key={option.id}
              style={styles.sortOption}
              onPress={() => {
                setSortBy(option.id);
                setShowSort(false);
              }}
            >
              <Text style={[
                styles.sortOptionText,
                sortBy === option.id && styles.selectedSortOption
              ]}>
                {option.label}
              </Text>
              {sortBy === option.id && (
                <Text style={styles.checkmark}>✓</Text>
              )}
            </TouchableOpacity>
          ))}
        </View>
      </View>
    </Modal>
  );

  const getActiveFiltersCount = () => {
    let count = 0;
    if (selectedPriceRange) count++;
    if (selectedDiscount) count++;
    if (selectedBrands.length > 0) count++;
    if (selectedRating) count++;
    if (showOnlyInStock) count++;
    if (showOnlyFreeDelivery) count++;
    return count;
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <ArrowLeft size={24} color="#1F2937" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>{category?.toString().charAt(0).toUpperCase() + category?.toString().slice(1)}</Text>
        <TouchableOpacity style={styles.cartButton}>
          <ShoppingCart size={24} color="#1F2937" />
        </TouchableOpacity>
      </View>

      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <Search size={20} color="#666" style={styles.searchIcon} />
        <TextInput
          style={styles.searchInput}
          placeholder={`Search for products, brands in ${category}`}
          value={searchQuery}
          onChangeText={setSearchQuery}
          returnKeyType="search"
        />
        {searchQuery.length > 0 && (
          <TouchableOpacity onPress={() => setSearchQuery('')}>
            <X size={20} color="#666" />
          </TouchableOpacity>
        )}
      </View>

      {/* Filter and Sort Bar */}
      <View style={styles.filterSortBar}>
        <TouchableOpacity 
          style={styles.filterButton}
          onPress={() => setShowSort(true)}
        >
          <SlidersHorizontal size={16} color="#374151" />
          <Text style={styles.filterButtonText}>Sort</Text>
          <ChevronDown size={14} color="#374151" />
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={[styles.filterButton, getActiveFiltersCount() > 0 && styles.activeFilterButton]}
          onPress={() => setShowFilters(true)}
        >
          <Filter size={16} color="#374151" />
          <Text style={styles.filterButtonText}>Filter</Text>
          {getActiveFiltersCount() > 0 && (
            <View style={styles.filterBadge}>
              <Text style={styles.filterBadgeText}>{getActiveFiltersCount()}</Text>
            </View>
          )}
        </TouchableOpacity>
        
        <View style={styles.viewToggle}>
          <TouchableOpacity 
            style={[styles.viewButton, viewMode === 'grid' && styles.activeViewButton]}
            onPress={() => setViewMode('grid')}
          >
            <Grid3x3 size={16} color={viewMode === 'grid' ? "#FF6B35" : "#6B7280"} />
          </TouchableOpacity>
          <TouchableOpacity 
            style={[styles.viewButton, viewMode === 'list' && styles.activeViewButton]}
            onPress={() => setViewMode('list')}
          >
            <List size={16} color={viewMode === 'list' ? "#FF6B35" : "#6B7280"} />
          </TouchableOpacity>
        </View>
        
        <Text style={styles.resultCount}>
          {sortedProducts.length} products
        </Text>
      </View>

      {/* Active Filters Display */}
      {getActiveFiltersCount() > 0 && (
        <ScrollView 
          horizontal 
          showsHorizontalScrollIndicator={false}
          style={styles.activeFiltersContainer}
          contentContainerStyle={styles.activeFiltersContent}
        >
          {selectedPriceRange && (
            <View style={styles.activeFilterChip}>
              <Text style={styles.activeFilterText}>
                {priceRanges.find(r => r.id === selectedPriceRange)?.label}
              </Text>
              <TouchableOpacity onPress={() => setSelectedPriceRange(null)}>
                <X size={14} color="#6B7280" />
              </TouchableOpacity>
            </View>
          )}
          {selectedDiscount && (
            <View style={styles.activeFilterChip}>
              <Text style={styles.activeFilterText}>
                {discountRanges.find(d => d.id === selectedDiscount)?.label}
              </Text>
              <TouchableOpacity onPress={() => setSelectedDiscount(null)}>
                <X size={14} color="#6B7280" />
              </TouchableOpacity>
            </View>
          )}
          {selectedBrands.map(brand => (
            <View key={brand} style={styles.activeFilterChip}>
              <Text style={styles.activeFilterText}>{brand}</Text>
              <TouchableOpacity onPress={() => setSelectedBrands(prev => prev.filter(b => b !== brand))}>
                <X size={14} color="#6B7280" />
              </TouchableOpacity>
            </View>
          ))}
          {selectedRating && (
            <View style={styles.activeFilterChip}>
              <Text style={styles.activeFilterText}>{selectedRating}★ & above</Text>
              <TouchableOpacity onPress={() => setSelectedRating(null)}>
                <X size={14} color="#6B7280" />
              </TouchableOpacity>
            </View>
          )}
        </ScrollView>
      )}

      {/* Products Grid */}
      <FlatList
        data={sortedProducts}
        renderItem={viewMode === 'grid' ? renderGridProduct : renderListProduct}
        keyExtractor={(item) => item.id}
        numColumns={viewMode === 'grid' ? 2 : 1}
        columnWrapperStyle={viewMode === 'grid' ? styles.productRow : undefined}
        contentContainerStyle={styles.productsList}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={() => (
          <View style={styles.emptyState}>
            <Text style={styles.emptyStateTitle}>No products found</Text>
            <Text style={styles.emptyStateSubtitle}>
              Try adjusting your filters or search terms
            </Text>
            <TouchableOpacity 
              style={styles.clearFiltersButton}
              onPress={() => {
                setSearchQuery('');
                setSelectedPriceRange(null);
                setSelectedDiscount(null);
                setSelectedBrands([]);
                setSelectedRating(null);
                setShowOnlyInStock(false);
                setShowOnlyFreeDelivery(false);
              }}
            >
              <Text style={styles.clearFiltersButtonText}>Clear All Filters</Text>
            </TouchableOpacity>
          </View>
        )}
      />

      <FilterModal />
      <SortModal />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FA',
  },
  header: {
    backgroundColor: '#fff',
    paddingHorizontal: 16,
    paddingVertical: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  backButton: {
    padding: 4,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1F2937',
    flex: 1,
    textAlign: 'center',
  },
  cartButton: {
    padding: 4,
  },
  searchContainer: {
    backgroundColor: '#fff',
    marginHorizontal: 16,
    marginVertical: 12,
    borderRadius: 8,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    height: 44,
    elevation: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  searchIcon: {
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    color: '#333',
  },
  filterSortBar: {
    backgroundColor: '#fff',
    paddingHorizontal: 16,
    paddingVertical: 12,
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  filterButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderWidth: 1,
    borderColor: '#D1D5DB',
    borderRadius: 6,
    marginRight: 12,
    position: 'relative',
  },
  activeFilterButton: {
    borderColor: '#FF6B35',
    backgroundColor: '#FFF7ED',
  },
  filterButtonText: {
    fontSize: 14,
    color: '#374151',
    marginLeft: 6,
    marginRight: 4,
  },
  filterBadge: {
    position: 'absolute',
    top: -6,
    right: -6,
    backgroundColor: '#FF6B35',
    borderRadius: 10,
    width: 20,
    height: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  filterBadgeText: {
    fontSize: 10,
    color: '#fff',
    fontWeight: 'bold',
  },
  viewToggle: {
    flexDirection: 'row',
    borderWidth: 1,
    borderColor: '#D1D5DB',
    borderRadius: 6,
    marginRight: 12,
  },
  viewButton: {
    paddingHorizontal: 8,
    paddingVertical: 8,
  },
  activeViewButton: {
    backgroundColor: '#FFF7ED',
  },
  resultCount: {
    flex: 1,
    textAlign: 'right',
    fontSize: 14,
    color: '#6B7280',
  },
  activeFiltersContainer: {
    backgroundColor: '#F9FAFB',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  activeFiltersContent: {
    paddingHorizontal: 16,
  },
  activeFilterChip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FF6B35',
    borderRadius: 16,
    paddingHorizontal: 12,
    paddingVertical: 6,
    marginRight: 8,
  },
  activeFilterText: {
    fontSize: 12,
    color: '#fff',
    marginRight: 6,
  },
  productsList: {
    paddingHorizontal: 8,
    paddingVertical: 8,
  },
  productRow: {
    justifyContent: 'space-between',
    paddingHorizontal: 8,
  },
  productCard: {
    width: '48%',
    backgroundColor: '#fff',
    borderRadius: 12,
    marginBottom: 16,
    overflow: 'hidden',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  listProductCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    marginHorizontal: 8,
    marginBottom: 12,
    padding: 12,
    flexDirection: 'row',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  productImageContainer: {
    position: 'relative',
  },
  listImageContainer: {
    position: 'relative',
    marginRight: 12,
  },
  productImage: {
    width: '100%',
    height: 180,
  },
  listProductImage: {
    width: 100,
    height: 100,
    borderRadius: 8,
  },
  wishlistIcon: {
    position: 'absolute',
    top: 8,
    right: 8,
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 6,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 2,
  },
  discountBadge: {
    position: 'absolute',
    top: 8,
    left: 8,
    backgroundColor: '#FF6B35',
    borderRadius: 4,
    paddingHorizontal: 6,
    paddingVertical: 2,
  },
  listDiscountBadge: {
    position: 'absolute',
    top: 4,
    left: 4,
    backgroundColor: '#FF6B35',
    borderRadius: 4,
    paddingHorizontal: 4,
    paddingVertical: 2,
  },
  discountText: {
    fontSize: 10,
    fontWeight: 'bold',
    color: '#fff',
  },
  newBadge: {
    position: 'absolute',
    top: 8,
    right: 8,
    backgroundColor: '#10B981',
    borderRadius: 4,
    paddingHorizontal: 6,
    paddingVertical: 2,
  },
  listNewBadge: {
    position: 'absolute',
    top: 4,
    right: 4,
    backgroundColor: '#10B981',
    borderRadius: 4,
    paddingHorizontal: 4,
    paddingVertical: 2,
  },
  newText: {
    fontSize: 9,
    fontWeight: 'bold',
    color: '#fff',
  },
  bestsellerBadge: {
    position: 'absolute',
    bottom: 8,
    left: 8,
    backgroundColor: '#8B5CF6',
    borderRadius: 4,
    paddingHorizontal: 6,
    paddingVertical: 2,
  },
  listBestsellerBadge: {
    backgroundColor: '#8B5CF6',
    borderRadius: 4,
    paddingHorizontal: 6,
    paddingVertical: 2,
    marginLeft: 8,
  },
  bestsellerText: {
    fontSize: 9,
    fontWeight: 'bold',
    color: '#fff',
  },
  listBestsellerText: {
    fontSize: 8,
    fontWeight: 'bold',
    color: '#fff',
  },
  outOfStockOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  outOfStockText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 14,
  },
  productInfo: {
    padding: 12,
  },
  listProductInfo: {
    flex: 1,
    justifyContent: 'space-between',
  },
  listProductHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  brandName: {
    fontSize: 12,
    color: '#6B7280',
    marginBottom: 2,
  },
  listBrandName: {
    fontSize: 12,
    color: '#6B7280',
  },
  productName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1F2937',
    marginBottom: 6,
    height: 36,
  },
  listProductName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1F2937',
    marginBottom: 6,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
  },
  listRatingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  rating: {
    fontSize: 12,
    color: '#374151',
    marginLeft: 4,
  },
  reviews: {
    fontSize: 12,
    color: '#9CA3AF',
    marginLeft: 4,
  },
  priceContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  listPriceContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  price: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1F2937',
    marginRight: 8,
  },
  listPrice: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1F2937',
    marginRight: 8,
  },
  originalPrice: {
    fontSize: 12,
    color: '#9CA3AF',
    textDecorationLine: 'line-through',
  },
  listOriginalPrice: {
    fontSize: 14,
    color: '#9CA3AF',
    textDecorationLine: 'line-through',
    marginRight: 8,
  },
  listSavings: {
    fontSize: 12,
    color: '#10B981',
    fontWeight: '600',
  },
  productFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  listProductFeatures: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    marginBottom: 8,
  },
  coinsContainer: {
    backgroundColor: '#FFF7ED',
    borderRadius: 4,
    paddingHorizontal: 6,
    paddingVertical: 2,
  },
  listCoinsContainer: {
    backgroundColor: '#FFF7ED',
    borderRadius: 4,
    paddingHorizontal: 6,
    paddingVertical: 2,
    marginRight: 8,
  },
  coinsText: {
    fontSize: 10,
    color: '#EA580C',
    fontWeight: '600',
  },
  freeDelivery: {
    fontSize: 10,
    color: '#10B981',
    fontWeight: '600',
  },
  listFreeDelivery: {
    fontSize: 10,
    color: '#10B981',
    fontWeight: '600',
    marginRight: 8,
  },
  listFastDelivery: {
    fontSize: 10,
    color: '#3B82F6',
    fontWeight: '600',
  },
  listOutOfStock: {
    fontSize: 12,
    color: '#EF4444',
    fontWeight: '600',
  },
  colorsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  colorDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    marginRight: 4,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  moreColors: {
    fontSize: 10,
    color: '#6B7280',
    marginLeft: 4,
  },
  deliveryInfo: {
    marginTop: 4,
  },
  returnPolicy: {
    fontSize: 10,
    color: '#6B7280',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  filterModal: {
    backgroundColor: '#fff',
    borderRadius: 16,
    width: '100%',
    maxHeight: '85%',
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 8,
  },
  filterHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  filterTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1F2937',
  },
  filterContent: {
    flex: 1,
    paddingHorizontal: 20,
    paddingVertical: 16,
  },
  filterSection: {
    marginBottom: 20,
  },
  filterSectionTitle: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#1F2937',
    marginBottom: 10,
  },
  filterOption: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    paddingHorizontal: 4,
  },
  checkbox: {
    width: 18,
    height: 18,
    borderWidth: 2,
    borderColor: '#D1D5DB',
    borderRadius: 4,
    marginRight: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkedBox: {
    backgroundColor: '#FF6B35',
    borderColor: '#FF6B35',
  },
  filterOptionText: {
    fontSize: 13,
    color: '#374151',
    flex: 1,
  },
  ratingOption: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  filterActions: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderTopWidth: 1,
    borderTopColor: '#E5E7EB',
    gap: 12,
  },
  clearButton: {
    flex: 1,
    paddingVertical: 14,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#D1D5DB',
    borderRadius: 8,
  },
  clearButtonText: {
    fontSize: 15,
    color: '#374151',
    fontWeight: '600',
  },
  applyButton: {
    flex: 1,
    paddingVertical: 14,
    alignItems: 'center',
    backgroundColor: '#FF6B35',
    borderRadius: 8,
  },
  applyButtonText: {
    fontSize: 15,
    color: '#fff',
    fontWeight: '600',
  },
  sortModal: {
    backgroundColor: '#fff',
    borderRadius: 16,
    width: '90%',
    maxHeight: '60%',
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 8,
  },
  sortHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  sortTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1F2937',
  },
  sortOption: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  sortOptionText: {
    fontSize: 16,
    color: '#374151',
  },
  selectedSortOption: {
    color: '#FF6B35',
    fontWeight: '600',
  },
  checkmark: {
    fontSize: 16,
    color: '#FF6B35',
    fontWeight: 'bold',
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 60,
    paddingHorizontal: 32,
  },
  emptyStateTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#374151',
    marginBottom: 8,
    textAlign: 'center',
  },
  emptyStateSubtitle: {
    fontSize: 16,
    color: '#9CA3AF',
    textAlign: 'center',
    marginBottom: 24,
    lineHeight: 22,
  },
  clearFiltersButton: {
    backgroundColor: '#FF6B35',
    borderRadius: 8,
    paddingVertical: 12,
    paddingHorizontal: 24,
  },
  clearFiltersButtonText: {
    fontSize: 16,
    color: '#fff',
    fontWeight: '600',
  },
});