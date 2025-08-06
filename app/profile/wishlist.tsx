import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  SafeAreaView,
  FlatList,
} from 'react-native';
import { ArrowLeft, Heart, ShoppingCart, Star, Share, Filter, Grid3x3, List } from 'lucide-react-native';
import { router } from 'expo-router';

const wishlistItems = [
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
    inStock: true,
    addedDate: '2 days ago',
    priceDropped: true,
    priceDropAmount: 200,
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
    inStock: true,
    addedDate: '1 week ago',
    priceDropped: false,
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
    inStock: false,
    addedDate: '3 days ago',
    priceDropped: false,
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
    inStock: true,
    addedDate: '5 days ago',
    priceDropped: true,
    priceDropAmount: 500,
  },
];

export default function WishlistScreen() {
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [selectedItems, setSelectedItems] = useState<string[]>([]);
  const [wishlist, setWishlist] = useState(wishlistItems);

  const removeFromWishlist = (itemId: string) => {
    setWishlist(prev => prev.filter(item => item.id !== itemId));
  };

  const moveToCart = (itemId: string) => {
    // Implementation for moving to cart
    console.log('Moving to cart:', itemId);
  };

  const shareItem = (item: any) => {
    // Implementation for sharing
    console.log('Sharing item:', item.name);
  };

  const renderGridItem = ({ item }: { item: any }) => (
    <TouchableOpacity 
      style={styles.gridItem}
      onPress={() => router.push(`/products/${item.id}`)}
    >
      <View style={styles.imageContainer}>
        <Image source={{ uri: item.image }} style={styles.productImage} />
        <TouchableOpacity 
          style={styles.removeButton}
          onPress={() => removeFromWishlist(item.id)}
        >
          <Heart size={20} color="#EF4444" fill="#EF4444" />
        </TouchableOpacity>
        
        {item.priceDropped && (
          <View style={styles.priceDropBadge}>
            <Text style={styles.priceDropText}>Price Dropped!</Text>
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
          <Text style={styles.originalPrice}>₹{item.originalPrice}</Text>
          <Text style={styles.discount}>{item.discount}% off</Text>
        </View>
        
        {item.priceDropped && (
          <Text style={styles.priceDropInfo}>
            Price dropped by ₹{item.priceDropAmount}
          </Text>
        )}
        
        <Text style={styles.addedDate}>Added {item.addedDate}</Text>
        
        <View style={styles.actionButtons}>
          <TouchableOpacity 
            style={[styles.actionButton, !item.inStock && styles.disabledButton]}
            onPress={() => moveToCart(item.id)}
            disabled={!item.inStock}
          >
            <ShoppingCart size={16} color={item.inStock ? "#fff" : "#9CA3AF"} />
            <Text style={[styles.actionButtonText, !item.inStock && styles.disabledButtonText]}>
              {item.inStock ? 'Move to Cart' : 'Notify Me'}
            </Text>
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={styles.shareButton}
            onPress={() => shareItem(item)}
          >
            <Share size={16} color="#6B7280" />
          </TouchableOpacity>
        </View>
      </View>
    </TouchableOpacity>
  );

  const renderListItem = ({ item }: { item: any }) => (
    <TouchableOpacity 
      style={styles.listItem}
      onPress={() => router.push(`/products/${item.id}`)}
    >
      <View style={styles.listImageContainer}>
        <Image source={{ uri: item.image }} style={styles.listProductImage} />
        {item.priceDropped && (
          <View style={styles.listPriceDropBadge}>
            <Text style={styles.priceDropText}>Price Drop!</Text>
          </View>
        )}
      </View>
      
      <View style={styles.listProductInfo}>
        <View style={styles.listProductHeader}>
          <Text style={styles.listBrandName}>{item.brand}</Text>
          <TouchableOpacity onPress={() => removeFromWishlist(item.id)}>
            <Heart size={20} color="#EF4444" fill="#EF4444" />
          </TouchableOpacity>
        </View>
        
        <Text style={styles.listProductName} numberOfLines={2}>{item.name}</Text>
        
        <View style={styles.listRatingContainer}>
          <Star size={14} color="#FFD700" fill="#FFD700" />
          <Text style={styles.rating}>{item.rating}</Text>
          <Text style={styles.reviews}>({item.reviews})</Text>
        </View>
        
        <View style={styles.listPriceContainer}>
          <Text style={styles.listPrice}>₹{item.price}</Text>
          <Text style={styles.listOriginalPrice}>₹{item.originalPrice}</Text>
          <Text style={styles.listDiscount}>{item.discount}% off</Text>
        </View>
        
        {item.priceDropped && (
          <Text style={styles.listPriceDropInfo}>
            Price dropped by ₹{item.priceDropAmount}
          </Text>
        )}
        
        <Text style={styles.listAddedDate}>Added {item.addedDate}</Text>
        
        <View style={styles.listActionButtons}>
          <TouchableOpacity 
            style={[styles.listActionButton, !item.inStock && styles.disabledButton]}
            onPress={() => moveToCart(item.id)}
            disabled={!item.inStock}
          >
            <Text style={[styles.listActionButtonText, !item.inStock && styles.disabledButtonText]}>
              {item.inStock ? 'Move to Cart' : 'Notify Me'}
            </Text>
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={styles.listShareButton}
            onPress={() => shareItem(item)}
          >
            <Share size={16} color="#6B7280" />
          </TouchableOpacity>
        </View>
        
        {!item.inStock && (
          <Text style={styles.listOutOfStock}>Out of Stock</Text>
        )}
      </View>
    </TouchableOpacity>
  );

  if (wishlist.length === 0) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
            <ArrowLeft size={24} color="#1F2937" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>My Wishlist</Text>
        </View>
        
        <View style={styles.emptyWishlist}>
          <Heart size={64} color="#E5E7EB" />
          <Text style={styles.emptyWishlistTitle}>Your wishlist is empty</Text>
          <Text style={styles.emptyWishlistSubtitle}>
            Save items you love by tapping the heart icon
          </Text>
          <TouchableOpacity 
            style={styles.continueShoppingButton}
            onPress={() => router.push('/(tabs)/')}
          >
            <Text style={styles.continueShoppingText}>Continue Shopping</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <ArrowLeft size={24} color="#1F2937" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>My Wishlist ({wishlist.length})</Text>
      </View>

      <View style={styles.toolbar}>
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
        
        <TouchableOpacity style={styles.filterButton}>
          <Filter size={16} color="#6B7280" />
          <Text style={styles.filterText}>Filter</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={wishlist}
        renderItem={viewMode === 'grid' ? renderGridItem : renderListItem}
        keyExtractor={(item) => item.id}
        numColumns={viewMode === 'grid' ? 2 : 1}
        columnWrapperStyle={viewMode === 'grid' ? styles.gridRow : undefined}
        contentContainerStyle={styles.productsList}
        showsVerticalScrollIndicator={false}
      />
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
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  backButton: {
    marginRight: 16,
    padding: 4,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1F2937',
  },
  toolbar: {
    backgroundColor: '#fff',
    paddingHorizontal: 16,
    paddingVertical: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  viewToggle: {
    flexDirection: 'row',
    borderWidth: 1,
    borderColor: '#D1D5DB',
    borderRadius: 6,
  },
  viewButton: {
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  activeViewButton: {
    backgroundColor: '#FFF7ED',
  },
  filterButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderWidth: 1,
    borderColor: '#D1D5DB',
    borderRadius: 6,
  },
  filterText: {
    fontSize: 14,
    color: '#6B7280',
    marginLeft: 6,
  },
  productsList: {
    paddingHorizontal: 8,
    paddingVertical: 8,
  },
  gridRow: {
    justifyContent: 'space-between',
    paddingHorizontal: 8,
  },
  gridItem: {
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
  listItem: {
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
  imageContainer: {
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
  removeButton: {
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
  priceDropBadge: {
    position: 'absolute',
    top: 8,
    left: 8,
    backgroundColor: '#10B981',
    borderRadius: 4,
    paddingHorizontal: 6,
    paddingVertical: 2,
  },
  listPriceDropBadge: {
    position: 'absolute',
    top: 4,
    left: 4,
    backgroundColor: '#10B981',
    borderRadius: 4,
    paddingHorizontal: 4,
    paddingVertical: 2,
  },
  priceDropText: {
    fontSize: 10,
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
    marginBottom: 6,
  },
  listPriceContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
  },
  price: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1F2937',
    marginRight: 6,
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
    marginRight: 6,
  },
  listOriginalPrice: {
    fontSize: 14,
    color: '#9CA3AF',
    textDecorationLine: 'line-through',
    marginRight: 8,
  },
  discount: {
    fontSize: 12,
    color: '#10B981',
    fontWeight: '600',
  },
  listDiscount: {
    fontSize: 12,
    color: '#10B981',
    fontWeight: '600',
  },
  priceDropInfo: {
    fontSize: 11,
    color: '#10B981',
    fontWeight: '600',
    marginBottom: 4,
  },
  listPriceDropInfo: {
    fontSize: 12,
    color: '#10B981',
    fontWeight: '600',
    marginBottom: 6,
  },
  addedDate: {
    fontSize: 11,
    color: '#9CA3AF',
    marginBottom: 8,
  },
  listAddedDate: {
    fontSize: 12,
    color: '#9CA3AF',
    marginBottom: 8,
  },
  actionButtons: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  listActionButtons: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  actionButton: {
    flex: 1,
    backgroundColor: '#FF6B35',
    borderRadius: 6,
    paddingVertical: 8,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 8,
  },
  listActionButton: {
    flex: 1,
    backgroundColor: '#FF6B35',
    borderRadius: 6,
    paddingVertical: 8,
    alignItems: 'center',
    marginRight: 8,
  },
  disabledButton: {
    backgroundColor: '#F3F4F6',
  },
  actionButtonText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#fff',
    marginLeft: 4,
  },
  listActionButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#fff',
  },
  disabledButtonText: {
    color: '#9CA3AF',
  },
  shareButton: {
    padding: 8,
  },
  listShareButton: {
    padding: 8,
  },
  listOutOfStock: {
    fontSize: 12,
    color: '#EF4444',
    fontWeight: '600',
  },
  emptyWishlist: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 32,
  },
  emptyWishlistTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#374151',
    marginTop: 16,
    marginBottom: 8,
  },
  emptyWishlistSubtitle: {
    fontSize: 16,
    color: '#9CA3AF',
    textAlign: 'center',
    marginBottom: 24,
  },
  continueShoppingButton: {
    backgroundColor: '#FF6B35',
    borderRadius: 8,
    paddingVertical: 12,
    paddingHorizontal: 24,
  },
  continueShoppingText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#fff',
  },
});