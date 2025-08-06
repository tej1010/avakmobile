import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  TouchableOpacity,
  Image,
  FlatList,
  SafeAreaView,
  Modal,
  Dimensions,
} from 'react-native';
import { Search, Bell, MapPin, Star, Heart, Clock, TrendingUp, X, ArrowUpLeft, Filter, ChevronDown, Navigation } from 'lucide-react-native';
import { router } from 'expo-router';

const { width } = Dimensions.get('window');

const categories = [
  { id: '1', name: 'Fashion', image: 'https://images.pexels.com/photos/1536619/pexels-photo-1536619.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&fit=crop' },
  { id: '2', name: 'Electronics', image: 'https://images.pexels.com/photos/356056/pexels-photo-356056.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&fit=crop' },
  { id: '3', name: 'Home', image: 'https://images.pexels.com/photos/1129413/pexels-photo-1129413.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&fit=crop' },
  { id: '4', name: 'Beauty', image: 'https://images.pexels.com/photos/2533266/pexels-photo-2533266.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&fit=crop' },
];

const products = [
  {
    id: '1',
    name: 'Wireless Headphones',
    price: 2999,
    originalPrice: 4999,
    discount: 40,
    rating: 4.5,
    reviews: 234,
    image: 'https://images.pexels.com/photos/3394650/pexels-photo-3394650.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop',
    coins: 150,
  },
  {
    id: '2',
    name: 'Cotton T-Shirt',
    price: 599,
    originalPrice: 999,
    discount: 40,
    rating: 4.2,
    reviews: 89,
    image: 'https://images.pexels.com/photos/8532616/pexels-photo-8532616.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop',
    coins: 30,
  },
  {
    id: '3',
    name: 'Smart Watch',
    price: 12999,
    originalPrice: 15999,
    discount: 19,
    rating: 4.3,
    reviews: 456,
    image: 'https://images.pexels.com/photos/393047/pexels-photo-393047.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop',
    coins: 650,
  },
  {
    id: '4',
    name: 'Running Shoes',
    price: 3499,
    originalPrice: 5999,
    discount: 42,
    rating: 4.6,
    reviews: 178,
    image: 'https://images.pexels.com/photos/2529148/pexels-photo-2529148.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop',
    coins: 175,
  },
];

const banners = [
  'https://images.pexels.com/photos/230544/pexels-photo-230544.jpeg?auto=compress&cs=tinysrgb&w=800&h=300&fit=crop',
  'https://images.pexels.com/photos/1598505/pexels-photo-1598505.jpeg?auto=compress&cs=tinysrgb&w=800&h=300&fit=crop',
];

const recentlyViewedProducts = [
  {
    id: '1',
    name: 'Wireless Headphones',
    price: 2999,
    originalPrice: 4999,
    rating: 4.5,
    image: 'https://images.pexels.com/photos/3394650/pexels-photo-3394650.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&fit=crop',
    viewedDate: '2 days ago',
  },
  {
    id: '2',
    name: 'Cotton T-Shirt',
    price: 599,
    originalPrice: 999,
    rating: 4.2,
    image: 'https://images.pexels.com/photos/8532616/pexels-photo-8532616.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&fit=crop',
    viewedDate: '1 week ago',
  },
  {
    id: '3',
    name: 'Smart Watch',
    price: 12999,
    originalPrice: 15999,
    rating: 4.3,
    image: 'https://images.pexels.com/photos/393047/pexels-photo-393047.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&fit=crop',
    viewedDate: '3 days ago',
  },
];

const recommendedProducts = [
  {
    id: '4',
    name: 'Bluetooth Speaker',
    price: 1999,
    originalPrice: 2999,
    rating: 4.1,
    image: 'https://images.pexels.com/photos/1649771/pexels-photo-1649771.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&fit=crop',
    discount: 33,
    reason: 'Based on your recent searches',
  },
  {
    id: '5',
    name: 'Phone Case',
    price: 299,
    originalPrice: 499,
    rating: 4.0,
    image: 'https://images.pexels.com/photos/404280/pexels-photo-404280.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&fit=crop',
    discount: 40,
    reason: 'Frequently bought together',
  },
];

const buyAgainProducts = [
  {
    id: '6',
    name: 'Protein Powder',
    price: 1499,
    originalPrice: 1999,
    rating: 4.4,
    image: 'https://images.pexels.com/photos/4162449/pexels-photo-4162449.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&fit=crop',
    lastOrdered: 'Ordered 2 months ago',
    inStock: true,
  },
  {
    id: '7',
    name: 'Face Wash',
    price: 199,
    originalPrice: 299,
    rating: 4.2,
    image: 'https://images.pexels.com/photos/3685530/pexels-photo-3685530.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&fit=crop',
    lastOrdered: 'Ordered 1 month ago',
    inStock: true,
  },
];

const sponsoredProducts = [
  {
    id: 'sp1',
    name: 'Premium Laptop',
    price: 45999,
    originalPrice: 59999,
    rating: 4.6,
    image: 'https://images.pexels.com/photos/205421/pexels-photo-205421.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&fit=crop',
    sponsored: true,
    brand: 'TechBrand',
  },
  {
    id: 'sp2',
    name: 'Gaming Mouse',
    price: 1299,
    originalPrice: 1999,
    rating: 4.3,
    image: 'https://images.pexels.com/photos/2115256/pexels-photo-2115256.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&fit=crop',
    sponsored: true,
    brand: 'GameTech',
  },
];

const locations = [
  { id: '1', city: 'Mumbai', pincode: '400001', area: 'Fort' },
  { id: '2', city: 'Mumbai', pincode: '400050', area: 'Bandra West' },
  { id: '3', city: 'Mumbai', pincode: '400076', area: 'Powai' },
  { id: '4', city: 'Delhi', pincode: '110001', area: 'Connaught Place' },
  { id: '5', city: 'Bangalore', pincode: '560001', area: 'MG Road' },
  { id: '6', city: 'Chennai', pincode: '600001', area: 'T. Nagar' },
];

const searchSuggestions = [
  { id: '1', text: 'wireless headphones', type: 'product', category: 'Electronics' },
  { id: '2', text: 'cotton t-shirt', type: 'product', category: 'Fashion' },
  { id: '3', text: 'smartphone', type: 'product', category: 'Electronics' },
  { id: '4', text: 'running shoes', type: 'product', category: 'Fashion' },
  { id: '5', text: 'laptop', type: 'product', category: 'Electronics' },
  { id: '6', text: 'jeans', type: 'product', category: 'Fashion' },
  { id: '7', text: 'watch', type: 'product', category: 'Fashion' },
  { id: '8', text: 'bluetooth speaker', type: 'product', category: 'Electronics' },
];

const trendingSearches = [
  'iPhone 15',
  'Winter Collection',
  'Gaming Laptop',
  'Diwali Offers',
  'Wireless Earbuds',
  'Ethnic Wear',
  'Smart TV',
  'Fitness Tracker',
];

const popularCategories = [
  { name: 'Mobiles', icon: '📱', searches: '2.5M' },
  { name: 'Fashion', icon: '👗', searches: '1.8M' },
  { name: 'Electronics', icon: '💻', searches: '1.2M' },
  { name: 'Home & Kitchen', icon: '🏠', searches: '950K' },
  { name: 'Beauty', icon: '💄', searches: '780K' },
  { name: 'Sports', icon: '⚽', searches: '650K' },
];

export default function HomeScreen() {
  const [searchQuery, setSearchQuery] = useState('');
  const [currentBanner, setCurrentBanner] = useState(0);
  const [showSearchModal, setShowSearchModal] = useState(false);
  const [showLocationModal, setShowLocationModal] = useState(false);
  const [selectedLocation, setSelectedLocation] = useState(locations[0]);
  const [searchHistory, setSearchHistory] = useState([
    'wireless headphones',
    'cotton t-shirt',
    'smartphone under 20000',
    'running shoes',
    'laptop bag',
  ]);
  const [filteredSuggestions, setFilteredSuggestions] = useState(searchSuggestions);
  const [searchFocused, setSearchFocused] = useState(false);

  const renderCategory = ({ item }: { item: any }) => (
    <TouchableOpacity 
      style={styles.categoryItem}
      onPress={() => router.push(`/products/category/${item.name.toLowerCase()}`)}
    >
      <Image source={{ uri: item.image }} style={styles.categoryImage} />
      <Text style={styles.categoryText}>{item.name}</Text>
    </TouchableOpacity>
  );

  const renderProduct = ({ item }: { item: any }) => (
    <TouchableOpacity 
      style={styles.productCard}
      onPress={() => router.push(`/products/${item.id}`)}
    >
      <View style={styles.productImageContainer}>
        <Image source={{ uri: item.image }} style={styles.productImage} />
        <TouchableOpacity style={styles.wishlistIcon}>
          <Heart size={20} color="#666" />
        </TouchableOpacity>
        <View style={styles.discountBadge}>
          <Text style={styles.discountText}>{item.discount}% OFF</Text>
        </View>
      </View>
      <View style={styles.productInfo}>
        <Text style={styles.productName} numberOfLines={2}>{item.name}</Text>
        <View style={styles.ratingContainer}>
          <Star size={14} color="#FFD700" fill="#FFD700" />
          <Text style={styles.rating}>{item.rating}</Text>
          <Text style={styles.reviews}>({item.reviews})</Text>
        </View>
        <View style={styles.priceContainer}>
          <Text style={styles.price}>₹{item.price}</Text>
          <Text style={styles.originalPrice}>₹{item.originalPrice}</Text>
        </View>
        <View style={styles.coinsContainer}>
          <Text style={styles.coinsText}>Earn {item.coins} coins</Text>
        </View>
      </View>
    </TouchableOpacity>
  );

  const handleSearchChange = (text: string) => {
    setSearchQuery(text);
    if (text.length > 0) {
      const filtered = searchSuggestions.filter(suggestion =>
        suggestion.text.toLowerCase().includes(text.toLowerCase())
      );
      setFilteredSuggestions(filtered);
    } else {
      setFilteredSuggestions(searchSuggestions);
    }
  };

  const handleSearchSubmit = (query: string) => {
    if (query.trim()) {
      // Add to search history if not already present
      if (!searchHistory.includes(query.trim())) {
        setSearchHistory(prev => [query.trim(), ...prev.slice(0, 4)]);
      }
      setShowSearchModal(false);
      setSearchQuery('');
      // Navigate to search results
      router.push(`/products/category/search?q=${encodeURIComponent(query)}`);
    }
  };

  const removeFromHistory = (item: string) => {
    setSearchHistory(prev => prev.filter(h => h !== item));
  };

  const clearAllHistory = () => {
    setSearchHistory([]);
  };

  const SearchModal = () => (
    <Modal
      visible={showSearchModal}
      animationType="slide"
      transparent={false}
      onRequestClose={() => setShowSearchModal(false)}
    >
      <SafeAreaView style={styles.searchModalContainer}>
        {/* Search Header */}
        <View style={styles.searchModalHeader}>
          <TouchableOpacity 
            onPress={() => setShowSearchModal(false)}
            style={styles.searchBackButton}
          >
            <ArrowUpLeft size={24} color="#1F2937" />
          </TouchableOpacity>
          
          <View style={styles.searchModalInputContainer}>
            <Search size={20} color="#9CA3AF" style={styles.searchModalIcon} />
            <TextInput
              style={styles.searchModalInput}
              placeholder="Search for products, brands and more"
              value={searchQuery}
              onChangeText={handleSearchChange}
              onSubmitEditing={() => handleSearchSubmit(searchQuery)}
              autoFocus
              returnKeyType="search"
            />
            {searchQuery.length > 0 && (
              <TouchableOpacity onPress={() => setSearchQuery('')}>
                <X size={20} color="#9CA3AF" />
              </TouchableOpacity>
            )}
          </View>
        </View>

        <ScrollView style={styles.searchModalContent} showsVerticalScrollIndicator={false}>
          {/* Search Suggestions */}
          {searchQuery.length > 0 && (
            <View style={styles.searchSection}>
              <Text style={styles.searchSectionTitle}>Suggestions</Text>
              {filteredSuggestions.slice(0, 6).map((suggestion) => (
                <TouchableOpacity
                  key={suggestion.id}
                  style={styles.suggestionItem}
                  onPress={() => handleSearchSubmit(suggestion.text)}
                >
                  <Search size={16} color="#9CA3AF" />
                  <Text style={styles.suggestionText}>{suggestion.text}</Text>
                  <Text style={styles.suggestionCategory}>in {suggestion.category}</Text>
                </TouchableOpacity>
              ))}
            </View>
          )}

          {/* Search History */}
          {searchQuery.length === 0 && searchHistory.length > 0 && (
            <View style={styles.searchSection}>
              <View style={styles.searchSectionHeader}>
                <Text style={styles.searchSectionTitle}>Recent Searches</Text>
                <TouchableOpacity onPress={clearAllHistory}>
                  <Text style={styles.clearAllText}>Clear All</Text>
                </TouchableOpacity>
              </View>
              {searchHistory.map((item, index) => (
                <View key={index} style={styles.historyItem}>
                  <TouchableOpacity
                    style={styles.historyItemContent}
                    onPress={() => handleSearchSubmit(item)}
                  >
                    <Clock size={16} color="#9CA3AF" />
                    <Text style={styles.historyText}>{item}</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    onPress={() => removeFromHistory(item)}
                    style={styles.removeHistoryButton}
                  >
                    <X size={16} color="#9CA3AF" />
                  </TouchableOpacity>
                </View>
              ))}
            </View>
          )}

          {/* Trending Searches */}
          {searchQuery.length === 0 && (
            <View style={styles.searchSection}>
              <Text style={styles.searchSectionTitle}>🔥 Trending Searches</Text>
              <View style={styles.trendingContainer}>
                {trendingSearches.map((trend, index) => (
                  <TouchableOpacity
                    key={index}
                    style={styles.trendingChip}
                    onPress={() => handleSearchSubmit(trend)}
                  >
                    <TrendingUp size={14} color="#FF6B35" />
                    <Text style={styles.trendingText}>{trend}</Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>
          )}

          {/* Popular Categories */}
          {searchQuery.length === 0 && (
            <View style={styles.searchSection}>
              <Text style={styles.searchSectionTitle}>Popular Categories</Text>
              <View style={styles.categoriesGrid}>
                {popularCategories.map((category, index) => (
                  <TouchableOpacity
                    key={index}
                    style={styles.categorySearchItem}
                    onPress={() => handleSearchSubmit(category.name)}
                  >
                    <Text style={styles.categoryIcon}>{category.icon}</Text>
                    <View style={styles.categoryInfo}>
                      <Text style={styles.categoryName}>{category.name}</Text>
                      <Text style={styles.categorySearches}>{category.searches} searches</Text>
                    </View>
                  </TouchableOpacity>
                ))}
              </View>
            </View>
          )}

          {/* Quick Filters */}
          {searchQuery.length === 0 && (
            <View style={styles.searchSection}>
              <Text style={styles.searchSectionTitle}>Quick Filters</Text>
              <View style={styles.quickFiltersContainer}>
                <TouchableOpacity style={styles.quickFilterChip}>
                  <Text style={styles.quickFilterText}>Under ₹500</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.quickFilterChip}>
                  <Text style={styles.quickFilterText}>Free Delivery</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.quickFilterChip}>
                  <Text style={styles.quickFilterText}>4★ & above</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.quickFilterChip}>
                  <Text style={styles.quickFilterText}>50% off or more</Text>
                </TouchableOpacity>
              </View>
            </View>
          )}
        </ScrollView>
      </SafeAreaView>
    </Modal>
  );

  const LocationModal = () => (
    <Modal
      visible={showLocationModal}
      animationType="slide"
      transparent={false}
      onRequestClose={() => setShowLocationModal(false)}
    >
      <SafeAreaView style={styles.locationModalContainer}>
        <View style={styles.locationModalHeader}>
          <TouchableOpacity 
            onPress={() => setShowLocationModal(false)}
            style={styles.locationBackButton}
          >
            <ArrowUpLeft size={24} color="#1F2937" />
          </TouchableOpacity>
          <Text style={styles.locationModalTitle}>Choose Location</Text>
        </View>

        <View style={styles.locationSearchContainer}>
          <Search size={20} color="#9CA3AF" style={styles.locationSearchIcon} />
          <TextInput
            style={styles.locationSearchInput}
            placeholder="Search for area, city name"
            autoFocus
          />
        </View>

        <ScrollView style={styles.locationsList}>
          <View style={styles.locationSection}>
            <View style={styles.locationSectionHeader}>
              <Navigation size={16} color="#FF6B35" />
              <Text style={styles.locationSectionTitle}>Use Current Location</Text>
            </View>
            <TouchableOpacity style={styles.currentLocationButton}>
              <Text style={styles.currentLocationText}>Detect my location</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.locationSection}>
            <Text style={styles.locationSectionTitle}>Popular Locations</Text>
            {locations.map((location) => (
              <TouchableOpacity
                key={location.id}
                style={[
                  styles.locationItem,
                  selectedLocation.id === location.id && styles.selectedLocationItem
                ]}
                onPress={() => {
                  setSelectedLocation(location);
                  setShowLocationModal(false);
                }}
              >
                <MapPin size={16} color="#6B7280" />
                <View style={styles.locationItemContent}>
                  <Text style={styles.locationItemCity}>{location.city}</Text>
                  <Text style={styles.locationItemDetails}>{location.area} - {location.pincode}</Text>
                </View>
                {selectedLocation.id === location.id && (
                  <View style={styles.selectedLocationIndicator}>
                    <Text style={styles.selectedLocationCheck}>✓</Text>
                  </View>
                )}
              </TouchableOpacity>
            ))}
          </View>
        </ScrollView>
      </SafeAreaView>
    </Modal>
  );

  const renderSponsoredProduct = ({ item }: { item: any }) => (
    <TouchableOpacity style={styles.sponsoredProductCard}>
      <View style={styles.sponsoredBadge}>
        <Text style={styles.sponsoredText}>Sponsored</Text>
      </View>
      <Image source={{ uri: item.image }} style={styles.sponsoredProductImage} />
      <View style={styles.sponsoredProductInfo}>
        <Text style={styles.sponsoredBrand}>{item.brand}</Text>
        <Text style={styles.sponsoredProductName} numberOfLines={2}>{item.name}</Text>
        <View style={styles.sponsoredRating}>
          <Star size={12} color="#FFD700" fill="#FFD700" />
          <Text style={styles.sponsoredRatingText}>{item.rating}</Text>
        </View>
        <View style={styles.sponsoredPriceContainer}>
          <Text style={styles.sponsoredPrice}>₹{item.price}</Text>
          <Text style={styles.sponsoredOriginalPrice}>₹{item.originalPrice}</Text>
        </View>
      </View>
    </TouchableOpacity>
  );

  const renderRecentlyViewed = ({ item }: { item: any }) => (
    <TouchableOpacity style={styles.recentlyViewedCard}>
      <Image source={{ uri: item.image }} style={styles.recentlyViewedImage} />
      <View style={styles.recentlyViewedInfo}>
        <Text style={styles.recentlyViewedName} numberOfLines={2}>{item.name}</Text>
        <View style={styles.recentlyViewedRating}>
          <Star size={12} color="#FFD700" fill="#FFD700" />
          <Text style={styles.recentlyViewedRatingText}>{item.rating}</Text>
        </View>
        <View style={styles.recentlyViewedPriceContainer}>
          <Text style={styles.recentlyViewedPrice}>₹{item.price}</Text>
          <Text style={styles.recentlyViewedOriginalPrice}>₹{item.originalPrice}</Text>
        </View>
        <Text style={styles.viewedDate}>Viewed {item.viewedDate}</Text>
      </View>
    </TouchableOpacity>
  );

  const renderRecommended = ({ item }: { item: any }) => (
    <TouchableOpacity style={styles.recommendedCard}>
      <Image source={{ uri: item.image }} style={styles.recommendedImage} />
      <View style={styles.recommendedInfo}>
        <Text style={styles.recommendedName} numberOfLines={2}>{item.name}</Text>
        <View style={styles.recommendedRating}>
          <Star size={12} color="#FFD700" fill="#FFD700" />
          <Text style={styles.recommendedRatingText}>{item.rating}</Text>
        </View>
        <View style={styles.recommendedPriceContainer}>
          <Text style={styles.recommendedPrice}>₹{item.price}</Text>
          <Text style={styles.recommendedOriginalPrice}>₹{item.originalPrice}</Text>
        </View>
        <Text style={styles.recommendedReason}>{item.reason}</Text>
      </View>
    </TouchableOpacity>
  );

  const renderBuyAgain = ({ item }: { item: any }) => (
    <TouchableOpacity style={styles.buyAgainCard}>
      <Image source={{ uri: item.image }} style={styles.buyAgainImage} />
      <View style={styles.buyAgainInfo}>
        <Text style={styles.buyAgainName} numberOfLines={2}>{item.name}</Text>
        <View style={styles.buyAgainRating}>
          <Star size={12} color="#FFD700" fill="#FFD700" />
          <Text style={styles.buyAgainRatingText}>{item.rating}</Text>
        </View>
        <View style={styles.buyAgainPriceContainer}>
          <Text style={styles.buyAgainPrice}>₹{item.price}</Text>
          <Text style={styles.buyAgainOriginalPrice}>₹{item.originalPrice}</Text>
        </View>
        <Text style={styles.lastOrdered}>{item.lastOrdered}</Text>
        <TouchableOpacity style={styles.buyAgainButton}>
          <Text style={styles.buyAgainButtonText}>Buy Again</Text>
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <SearchModal />
      <LocationModal />
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.headerTop}>
            <Text style={styles.logo}>Aavak</Text>
            <View style={styles.headerIcons}>
              <TouchableOpacity style={styles.headerIcon}>
                <Bell size={24} color="#333" />
              </TouchableOpacity>
            </View>
          </View>
          
          <TouchableOpacity 
            style={styles.locationContainer}
            onPress={() => setShowLocationModal(true)}
          >
            <MapPin size={16} color="#666" />
            <Text style={styles.locationText}>
              Deliver to {selectedLocation.city}, {selectedLocation.pincode}
            </Text>
            <ChevronDown size={16} color="#666" />
          </TouchableOpacity>

          {/* Search Bar */}
          <View style={styles.searchContainer}>
            <Search size={20} color="#666" style={styles.searchIcon} />
            <TouchableOpacity
              style={styles.searchInput}
              onPress={() => setShowSearchModal(true)}
            >
              <Text style={styles.searchPlaceholder}>
                Search for products, brands and more
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Sponsored Products */}
        <View style={styles.section}>
          <FlatList
            data={sponsoredProducts}
            renderItem={renderSponsoredProduct}
            keyExtractor={(item) => item.id}
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.sponsoredList}
          />
        </View>

        {/* Banner */}
        <View style={styles.bannerContainer}>
          <Image source={{ uri: banners[currentBanner] }} style={styles.bannerImage} />
        </View>

        {/* Categories */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Shop by Category</Text>
          <FlatList
            data={categories}
            renderItem={renderCategory}
            keyExtractor={(item) => item.id}
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.categoriesList}
          />
        </View>

        {/* Special Offers */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Special Offers</Text>
          <View style={styles.offersContainer}>
            <TouchableOpacity style={styles.offerCard}>
              <Text style={styles.offerTitle}>Double Coins</Text>
              <Text style={styles.offerSubtitle}>On first order</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.offerCard}>
              <Text style={styles.offerTitle}>Refer & Earn</Text>
              <Text style={styles.offerSubtitle}>Get 500 coins</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Keep Shopping For (Recently Viewed) */}
        {recentlyViewedProducts.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Keep shopping for</Text>
            <FlatList
              data={recentlyViewedProducts}
              renderItem={renderRecentlyViewed}
              keyExtractor={(item) => item.id}
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.recentlyViewedList}
            />
          </View>
        )}

        {/* Deals Based on Your Shopping */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Deals based on your shopping</Text>
          <FlatList
            data={recommendedProducts}
            renderItem={renderRecommended}
            keyExtractor={(item) => item.id}
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.recommendedList}
          />
        </View>

        {/* Buy Again */}
        {buyAgainProducts.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Buy Again</Text>
            <FlatList
              data={buyAgainProducts}
              renderItem={renderBuyAgain}
              keyExtractor={(item) => item.id}
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.buyAgainList}
            />
          </View>
        )}

        {/* Products */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Trending Products</Text>
          <FlatList
            data={products}
            renderItem={renderProduct}
            keyExtractor={(item) => item.id}
            numColumns={2}
            columnWrapperStyle={styles.productRow}
            scrollEnabled={false}
          />
        </View>
      </ScrollView>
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
    paddingTop: 8,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  logo: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#FF6B35',
  },
  headerIcons: {
    flexDirection: 'row',
  },
  headerIcon: {
    padding: 8,
  },
  locationContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  locationText: {
    marginLeft: 4,
    marginRight: 4,
    fontSize: 14,
    color: '#666',
    flex: 1,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F3F4F6',
    borderRadius: 8,
    paddingHorizontal: 12,
    height: 44,
  },
  searchIcon: {
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    justifyContent: 'center',
  },
  searchPlaceholder: {
    fontSize: 16,
    color: '#9CA3AF',
  },
  searchModalContainer: {
    flex: 1,
    backgroundColor: '#F8F9FA',
  },
  searchModalHeader: {
    backgroundColor: '#fff',
    paddingHorizontal: 16,
    paddingVertical: 12,
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  searchBackButton: {
    marginRight: 12,
    padding: 4,
  },
  searchModalInputContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F3F4F6',
    borderRadius: 8,
    paddingHorizontal: 12,
    height: 44,
  },
  searchModalIcon: {
    marginRight: 8,
  },
  searchModalInput: {
    flex: 1,
    fontSize: 16,
    color: '#1F2937',
  },
  searchModalContent: {
    flex: 1,
  },
  searchSection: {
    backgroundColor: '#fff',
    marginBottom: 8,
    paddingVertical: 16,
  },
  searchSectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    marginBottom: 12,
  },
  searchSectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1F2937',
    paddingHorizontal: 16,
    marginBottom: 12,
  },
  clearAllText: {
    fontSize: 14,
    color: '#FF6B35',
    fontWeight: '600',
  },
  suggestionItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  suggestionText: {
    fontSize: 16,
    color: '#1F2937',
    marginLeft: 12,
    flex: 1,
  },
  suggestionCategory: {
    fontSize: 12,
    color: '#9CA3AF',
  },
  historyItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  historyItemContent: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  historyText: {
    fontSize: 16,
    color: '#374151',
    marginLeft: 12,
  },
  removeHistoryButton: {
    padding: 4,
  },
  trendingContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 16,
    gap: 8,
  },
  trendingChip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF7ED',
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 8,
    marginBottom: 8,
  },
  trendingText: {
    fontSize: 14,
    color: '#EA580C',
    fontWeight: '600',
    marginLeft: 6,
  },
  categoriesGrid: {
    paddingHorizontal: 16,
  },
  categorySearchItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  categoryIcon: {
    fontSize: 24,
    marginRight: 16,
  },
  categoryInfo: {
    flex: 1,
  },
  categoryName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1F2937',
    marginBottom: 2,
  },
  categorySearches: {
    fontSize: 12,
    color: '#9CA3AF',
  },
  quickFiltersContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 16,
    gap: 8,
  },
  quickFilterChip: {
    backgroundColor: '#F3F4F6',
    borderRadius: 16,
    paddingHorizontal: 12,
    paddingVertical: 8,
    marginBottom: 8,
  },
  quickFilterText: {
    fontSize: 14,
    color: '#374151',
    fontWeight: '600',
  },
  locationModalContainer: {
    flex: 1,
    backgroundColor: '#F8F9FA',
  },
  locationModalHeader: {
    backgroundColor: '#fff',
    paddingHorizontal: 16,
    paddingVertical: 12,
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  locationBackButton: {
    marginRight: 12,
    padding: 4,
  },
  locationModalTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1F2937',
  },
  locationSearchContainer: {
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
  locationSearchIcon: {
    marginRight: 8,
  },
  locationSearchInput: {
    flex: 1,
    fontSize: 16,
    color: '#333',
  },
  locationsList: {
    flex: 1,
  },
  locationSection: {
    backgroundColor: '#fff',
    marginBottom: 8,
    paddingVertical: 16,
  },
  locationSectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    marginBottom: 12,
  },
  locationSectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1F2937',
    marginLeft: 8,
  },
  currentLocationButton: {
    marginHorizontal: 16,
    backgroundColor: '#FFF7ED',
    borderRadius: 8,
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderWidth: 1,
    borderColor: '#FF6B35',
  },
  currentLocationText: {
    fontSize: 14,
    color: '#FF6B35',
    fontWeight: '600',
    textAlign: 'center',
  },
  locationItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  selectedLocationItem: {
    backgroundColor: '#FFF7ED',
  },
  locationItemContent: {
    flex: 1,
    marginLeft: 12,
  },
  locationItemCity: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1F2937',
    marginBottom: 2,
  },
  locationItemDetails: {
    fontSize: 14,
    color: '#6B7280',
  },
  selectedLocationIndicator: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#FF6B35',
    justifyContent: 'center',
    alignItems: 'center',
  },
  selectedLocationCheck: {
    color: '#fff',
    fontSize: 12,
    fontWeight: 'bold',
  },
  sponsoredList: {
    paddingHorizontal: 16,
  },
  sponsoredProductCard: {
    width: 160,
    backgroundColor: '#fff',
    borderRadius: 12,
    marginRight: 12,
    overflow: 'hidden',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    position: 'relative',
  },
  sponsoredBadge: {
    position: 'absolute',
    top: 8,
    left: 8,
    backgroundColor: '#8B5CF6',
    borderRadius: 4,
    paddingHorizontal: 6,
    paddingVertical: 2,
    zIndex: 1,
  },
  sponsoredText: {
    fontSize: 10,
    fontWeight: 'bold',
    color: '#fff',
  },
  sponsoredProductImage: {
    width: '100%',
    height: 120,
  },
  sponsoredProductInfo: {
    padding: 12,
  },
  sponsoredBrand: {
    fontSize: 12,
    color: '#6B7280',
    marginBottom: 2,
  },
  sponsoredProductName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1F2937',
    marginBottom: 6,
    height: 36,
  },
  sponsoredRating: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
  },
  sponsoredRatingText: {
    fontSize: 12,
    color: '#374151',
    marginLeft: 4,
  },
  sponsoredPriceContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  sponsoredPrice: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#1F2937',
    marginRight: 6,
  },
  sponsoredOriginalPrice: {
    fontSize: 12,
    color: '#9CA3AF',
    textDecorationLine: 'line-through',
  },
  recentlyViewedList: {
    paddingHorizontal: 16,
  },
  recentlyViewedCard: {
    width: 140,
    backgroundColor: '#fff',
    borderRadius: 12,
    marginRight: 12,
    overflow: 'hidden',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  recentlyViewedImage: {
    width: '100%',
    height: 100,
  },
  recentlyViewedInfo: {
    padding: 10,
  },
  recentlyViewedName: {
    fontSize: 12,
    fontWeight: '600',
    color: '#1F2937',
    marginBottom: 4,
    height: 32,
  },
  recentlyViewedRating: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  recentlyViewedRatingText: {
    fontSize: 10,
    color: '#374151',
    marginLeft: 4,
  },
  recentlyViewedPriceContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  recentlyViewedPrice: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#1F2937',
    marginRight: 4,
  },
  recentlyViewedOriginalPrice: {
    fontSize: 10,
    color: '#9CA3AF',
    textDecorationLine: 'line-through',
  },
  viewedDate: {
    fontSize: 10,
    color: '#9CA3AF',
  },
  recommendedList: {
    paddingHorizontal: 16,
  },
  recommendedCard: {
    width: 150,
    backgroundColor: '#fff',
    borderRadius: 12,
    marginRight: 12,
    overflow: 'hidden',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  recommendedImage: {
    width: '100%',
    height: 110,
  },
  recommendedInfo: {
    padding: 10,
  },
  recommendedName: {
    fontSize: 12,
    fontWeight: '600',
    color: '#1F2937',
    marginBottom: 4,
    height: 32,
  },
  recommendedRating: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  recommendedRatingText: {
    fontSize: 10,
    color: '#374151',
    marginLeft: 4,
  },
  recommendedPriceContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  recommendedPrice: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#1F2937',
    marginRight: 4,
  },
  recommendedOriginalPrice: {
    fontSize: 10,
    color: '#9CA3AF',
    textDecorationLine: 'line-through',
  },
  recommendedReason: {
    fontSize: 9,
    color: '#10B981',
    fontWeight: '600',
  },
  buyAgainList: {
    paddingHorizontal: 16,
  },
  buyAgainCard: {
    width: 150,
    backgroundColor: '#fff',
    borderRadius: 12,
    marginRight: 12,
    overflow: 'hidden',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  buyAgainImage: {
    width: '100%',
    height: 100,
  },
  buyAgainInfo: {
    padding: 10,
  },
  buyAgainName: {
    fontSize: 12,
    fontWeight: '600',
    color: '#1F2937',
    marginBottom: 4,
    height: 32,
  },
  buyAgainRating: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  buyAgainRatingText: {
    fontSize: 10,
    color: '#374151',
    marginLeft: 4,
  },
  buyAgainPriceContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  buyAgainPrice: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#1F2937',
    marginRight: 4,
  },
  buyAgainOriginalPrice: {
    fontSize: 10,
    color: '#9CA3AF',
    textDecorationLine: 'line-through',
  },
  lastOrdered: {
    fontSize: 9,
    color: '#6B7280',
    marginBottom: 8,
  },
  buyAgainButton: {
    backgroundColor: '#FF6B35',
    borderRadius: 6,
    paddingVertical: 6,
    alignItems: 'center',
  },
  buyAgainButtonText: {
    fontSize: 10,
    fontWeight: '600',
    color: '#fff',
  },
  bannerContainer: {
    marginHorizontal: 16,
    marginTop: 16,
    borderRadius: 12,
    overflow: 'hidden',
  },
  bannerImage: {
    width: '100%',
    height: 160,
  },
  section: {
    marginTop: 24,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1F2937',
    marginHorizontal: 16,
    marginBottom: 16,
  },
  categoriesList: {
    paddingHorizontal: 16,
  },
  categoryItem: {
    alignItems: 'center',
    marginRight: 20,
    width: 80,
  },
  categoryImage: {
    width: 64,
    height: 64,
    borderRadius: 32,
    marginBottom: 8,
  },
  categoryText: {
    fontSize: 12,
    color: '#374151',
    textAlign: 'center',
  },
  offersContainer: {
    flexDirection: 'row',
    paddingHorizontal: 16,
  },
  offerCard: {
    flex: 1,
    backgroundColor: '#20B2AA',
    borderRadius: 12,
    padding: 16,
    marginRight: 8,
    alignItems: 'center',
  },
  offerTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 4,
  },
  offerSubtitle: {
    fontSize: 12,
    color: '#E6FFFA',
  },
  productRow: {
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    marginBottom: 16,
  },
  productCard: {
    width: '48%',
    backgroundColor: '#fff',
    borderRadius: 12,
    overflow: 'hidden',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  productImageContainer: {
    position: 'relative',
  },
  productImage: {
    width: '100%',
    height: 160,
  },
  wishlistIcon: {
    position: 'absolute',
    top: 8,
    right: 8,
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 6,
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
  discountText: {
    fontSize: 10,
    fontWeight: 'bold',
    color: '#fff',
  },
  productInfo: {
    padding: 12,
  },
  productName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1F2937',
    marginBottom: 6,
    height: 36,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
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
    marginBottom: 6,
  },
  price: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1F2937',
    marginRight: 8,
  },
  originalPrice: {
    fontSize: 12,
    color: '#9CA3AF',
    textDecorationLine: 'line-through',
  },
  coinsContainer: {
    backgroundColor: '#FFF7ED',
    borderRadius: 4,
    paddingHorizontal: 6,
    paddingVertical: 2,
  },
  coinsText: {
    fontSize: 10,
    color: '#EA580C',
    fontWeight: '600',
  },
});