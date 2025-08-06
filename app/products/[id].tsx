import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  SafeAreaView,
  Dimensions,
  FlatList,
  Modal,
} from 'react-native';
import { ArrowLeft, Heart, Share, Star, ShoppingCart, Plus, Minus, Truck, Shield, RotateCcw, Award, ZoomIn, Play, MessageCircle, ThumbsUp, Filter, ChevronDown } from 'lucide-react-native';
import { router, useLocalSearchParams } from 'expo-router';

const { width } = Dimensions.get('window');

const productData = {
  '1': {
    id: '1',
    name: 'Premium Wireless Headphones',
    brand: 'AudioTech',
    price: 2999,
    originalPrice: 4999,
    discount: 40,
    rating: 4.5,
    reviews: 234,
    images: [
      'https://images.pexels.com/photos/3394650/pexels-photo-3394650.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&fit=crop',
      'https://images.pexels.com/photos/1649771/pexels-photo-1649771.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&fit=crop',
      'https://images.pexels.com/photos/205926/pexels-photo-205926.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&fit=crop',
    ],
    videoUrl: 'https://example.com/product-video.mp4',
    coins: 150,
    colors: [
      { name: 'Black', code: '#000000' },
      { name: 'White', code: '#FFFFFF' },
      { name: 'Blue', code: '#3B82F6' },
    ],
    sizes: [],
    inStock: true,
    stockCount: 15,
    fastDelivery: true,
    freeDelivery: true,
    deliveryDate: 'Tomorrow',
    description: 'Experience premium sound quality with these wireless headphones featuring active noise cancellation, 30-hour battery life, and premium comfort padding.',
    features: [
      'Active Noise Cancellation',
      '30-hour battery life',
      'Premium comfort padding',
      'Bluetooth 5.0 connectivity',
      'Quick charge - 15 min for 3 hours',
      'Voice assistant compatible',
    ],
    highlights: [
      'Premium Build Quality',
      'Industry Leading ANC',
      'All-Day Comfort',
      'Crystal Clear Calls',
    ],
    specifications: {
      'Driver Size': '40mm',
      'Frequency Response': '20Hz - 20kHz',
      'Impedance': '32 ohms',
      'Battery Life': '30 hours',
      'Charging Time': '2 hours',
      'Weight': '250g',
      'Connectivity': 'Bluetooth 5.0, 3.5mm Jack',
      'Noise Cancellation': 'Active (ANC)',
      'Microphone': 'Built-in with CVC',
      'Warranty': '1 Year',
    },
    warranty: '1 Year Manufacturer Warranty',
    returnPolicy: '7 days return policy',
    seller: 'AudioTech Official Store',
    sellerRating: 4.3,
    deliveryInfo: 'Free delivery by tomorrow',
    offers: [
      'Bank Offer: 10% off on HDFC Credit Cards',
      'Exchange Offer: Up to ₹1000 off on exchange',
      'No Cost EMI available',
    ],
    faqs: [
      {
        question: 'Is this product compatible with iPhone?',
        answer: 'Yes, these headphones are compatible with all Bluetooth-enabled devices including iPhone, Android, and laptops.',
      },
      {
        question: 'How long does the battery last?',
        answer: 'The battery provides up to 30 hours of playback time with ANC off, and 20 hours with ANC on.',
      },
      {
        question: 'Can I use these for calls?',
        answer: 'Yes, these headphones have a built-in microphone with CVC noise cancellation for clear calls.',
      },
    ],
  },
};

const reviews = [
  {
    id: '1',
    user: 'Rahul S.',
    userImage: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop',
    rating: 5,
    date: '2 days ago',
    title: 'Excellent sound quality!',
    comment: 'Excellent sound quality and comfortable to wear for long hours. Highly recommended!',
    helpful: 12,
    images: [
      'https://images.pexels.com/photos/3394650/pexels-photo-3394650.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&fit=crop',
    ],
    verified: true,
  },
  {
    id: '2',
    user: 'Priya M.',
    userImage: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop',
    rating: 4,
    date: '1 week ago',
    title: 'Good product, minor issues',
    comment: 'Good product but the bass could be better. Overall satisfied with the purchase.',
    helpful: 8,
    images: [],
    verified: true,
  },
  {
    id: '3',
    user: 'Amit K.',
    userImage: 'https://images.pexels.com/photos/614810/pexels-photo-614810.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop',
    rating: 5,
    date: '2 weeks ago',
    title: 'Perfect for office use',
    comment: 'Amazing noise cancellation feature. Perfect for office use and travel.',
    helpful: 15,
    images: [],
    verified: false,
  },
];

const relatedProducts = [
  {
    id: '6',
    name: 'Bluetooth Speaker',
    price: 1999,
    originalPrice: 2999,
    rating: 4.1,
    image: 'https://images.pexels.com/photos/1649771/pexels-photo-1649771.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&fit=crop',
  },
  {
    id: '7',
    name: 'Wireless Earbuds',
    price: 1499,
    originalPrice: 2499,
    rating: 4.3,
    image: 'https://images.pexels.com/photos/8534088/pexels-photo-8534088.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&fit=crop',
  },
  {
    id: '8',
    name: 'Gaming Headset',
    price: 3999,
    originalPrice: 5999,
    rating: 4.4,
    image: 'https://images.pexels.com/photos/3945683/pexels-photo-3945683.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&fit=crop',
  },
];

const reviewFilters = [
  { id: 'all', label: 'All Reviews' },
  { id: '5', label: '5 Star' },
  { id: '4', label: '4 Star' },
  { id: '3', label: '3 Star' },
  { id: '2', label: '2 Star' },
  { id: '1', label: '1 Star' },
  { id: 'verified', label: 'Verified Purchase' },
  { id: 'photos', label: 'With Photos' },
];

export default function ProductDetailScreen() {
  const { id } = useLocalSearchParams();
  const product = productData[id as keyof typeof productData];
  
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [selectedColor, setSelectedColor] = useState(product?.colors[0]);
  const [quantity, setQuantity] = useState(1);
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [activeTab, setActiveTab] = useState<'description' | 'specifications' | 'reviews' | 'qa'>('description');
  const [showImageModal, setShowImageModal] = useState(false);
  const [reviewFilter, setReviewFilter] = useState('all');
  const [showReviewFilters, setShowReviewFilters] = useState(false);
  const [expandedFAQ, setExpandedFAQ] = useState<number | null>(null);
  const [showAllOffers, setShowAllOffers] = useState(false);

  if (!product) {
    return (
      <SafeAreaView style={styles.container}>
        <Text>Product not found</Text>
      </SafeAreaView>
    );
  }

  const filteredReviews = reviews.filter(review => {
    if (reviewFilter === 'all') return true;
    if (reviewFilter === 'verified') return review.verified;
    if (reviewFilter === 'photos') return review.images.length > 0;
    return review.rating.toString() === reviewFilter;
  });

  const renderImagePagination = () => (
    <View style={styles.imagePagination}>
      {product.images.map((_, index) => (
        <View
          key={index}
          style={[
            styles.paginationDot,
            selectedImageIndex === index && styles.activePaginationDot
          ]}
        />
      ))}
    </View>
  );

  const ImageModal = () => (
    <Modal visible={showImageModal} animationType="fade" transparent>
      <View style={styles.imageModalOverlay}>
        <TouchableOpacity 
          style={styles.imageModalClose}
          onPress={() => setShowImageModal(false)}
        >
          <Text style={styles.imageModalCloseText}>✕</Text>
        </TouchableOpacity>
        <ScrollView
          horizontal
          pagingEnabled
          showsHorizontalScrollIndicator={false}
          contentOffset={{ x: selectedImageIndex * width, y: 0 }}
        >
          {product.images.map((image, index) => (
            <Image key={index} source={{ uri: image }} style={styles.modalImage} />
          ))}
        </ScrollView>
      </View>
    </Modal>
  );

  const renderReview = ({ item }: { item: any }) => (
    <View style={styles.reviewCard}>
      <View style={styles.reviewHeader}>
        <View style={styles.reviewUser}>
          <Image source={{ uri: item.userImage }} style={styles.reviewUserImage} />
          <View style={styles.reviewUserInfo}>
            <View style={styles.reviewUserNameContainer}>
              <Text style={styles.reviewUserName}>{item.user}</Text>
              {item.verified && (
                <View style={styles.verifiedBadge}>
                  <Text style={styles.verifiedText}>✓</Text>
                </View>
              )}
            </View>
            <Text style={styles.reviewDate}>{item.date}</Text>
          </View>
        </View>
        <TouchableOpacity style={styles.reviewMenuButton}>
          <Text style={styles.reviewMenuText}>⋯</Text>
        </TouchableOpacity>
      </View>
      
      <View style={styles.reviewRating}>
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            size={14}
            color="#FFD700"
            fill={star <= item.rating ? "#FFD700" : "none"}
          />
        ))}
        <Text style={styles.reviewTitle}>{item.title}</Text>
      </View>
      
      <Text style={styles.reviewComment}>{item.comment}</Text>
      
      {item.images.length > 0 && (
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.reviewImages}>
          {item.images.map((image: string, index: number) => (
            <Image key={index} source={{ uri: image }} style={styles.reviewImage} />
          ))}
        </ScrollView>
      )}
      
      <View style={styles.reviewActions}>
        <TouchableOpacity style={styles.helpfulButton}>
          <ThumbsUp size={14} color="#6B7280" />
          <Text style={styles.helpfulText}>Helpful ({item.helpful})</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.replyButton}>
          <MessageCircle size={14} color="#6B7280" />
          <Text style={styles.replyText}>Reply</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  const ReviewFiltersModal = () => (
    <Modal visible={showReviewFilters} animationType="slide" transparent>
      <View style={styles.modalOverlay}>
        <View style={styles.reviewFiltersModal}>
          <View style={styles.reviewFiltersHeader}>
            <Text style={styles.reviewFiltersTitle}>Filter Reviews</Text>
            <TouchableOpacity onPress={() => setShowReviewFilters(false)}>
              <Text style={styles.closeButton}>✕</Text>
            </TouchableOpacity>
          </View>
          
          {reviewFilters.map(filter => (
            <TouchableOpacity
              key={filter.id}
              style={styles.reviewFilterOption}
              onPress={() => {
                setReviewFilter(filter.id);
                setShowReviewFilters(false);
              }}
            >
              <Text style={[
                styles.reviewFilterText,
                reviewFilter === filter.id && styles.selectedReviewFilter
              ]}>
                {filter.label}
              </Text>
              {reviewFilter === filter.id && (
                <Text style={styles.checkmark}>✓</Text>
              )}
            </TouchableOpacity>
          ))}
        </View>
      </View>
    </Modal>
  );

  const renderFAQ = ({ item, index }: { item: any, index: number }) => (
    <View style={styles.faqItem}>
      <TouchableOpacity 
        style={styles.faqQuestion}
        onPress={() => setExpandedFAQ(expandedFAQ === index ? null : index)}
      >
        <Text style={styles.faqQuestionText}>{item.question}</Text>
        <ChevronDown 
          size={20} 
          color="#6B7280" 
          style={[
            styles.faqChevron,
            expandedFAQ === index && styles.faqChevronExpanded
          ]}
        />
      </TouchableOpacity>
      {expandedFAQ === index && (
        <Text style={styles.faqAnswer}>{item.answer}</Text>
      )}
    </View>
  );

  const renderRelatedProduct = ({ item }: { item: any }) => (
    <TouchableOpacity style={styles.relatedProductCard}>
      <Image source={{ uri: item.image }} style={styles.relatedProductImage} />
      <Text style={styles.relatedProductName} numberOfLines={2}>{item.name}</Text>
      <View style={styles.relatedProductRating}>
        <Star size={12} color="#FFD700" fill="#FFD700" />
        <Text style={styles.relatedProductRatingText}>{item.rating}</Text>
      </View>
      <View style={styles.relatedProductPrice}>
        <Text style={styles.relatedProductCurrentPrice}>₹{item.price}</Text>
        <Text style={styles.relatedProductOriginalPrice}>₹{item.originalPrice}</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.headerButton}>
          <ArrowLeft size={24} color="#1F2937" />
        </TouchableOpacity>
        <View style={styles.headerActions}>
          <TouchableOpacity style={styles.headerButton}>
            <Share size={24} color="#1F2937" />
          </TouchableOpacity>
          <TouchableOpacity 
            style={styles.headerButton}
            onPress={() => setIsWishlisted(!isWishlisted)}
          >
            <Heart 
              size={24} 
              color={isWishlisted ? "#EF4444" : "#1F2937"} 
              fill={isWishlisted ? "#EF4444" : "none"}
            />
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Product Images */}
        <View style={styles.imageContainer}>
          <ScrollView
            horizontal
            pagingEnabled
            showsHorizontalScrollIndicator={false}
            onMomentumScrollEnd={(event) => {
              const index = Math.round(event.nativeEvent.contentOffset.x / width);
              setSelectedImageIndex(index);
            }}
          >
            {product.images.map((image, index) => (
              <TouchableOpacity key={index} onPress={() => setShowImageModal(true)}>
                <Image source={{ uri: image }} style={styles.productImage} />
              </TouchableOpacity>
            ))}
          </ScrollView>
          
          <TouchableOpacity 
            style={styles.zoomButton}
            onPress={() => setShowImageModal(true)}
          >
            <ZoomIn size={20} color="#fff" />
          </TouchableOpacity>
          
          {product.videoUrl && (
            <TouchableOpacity style={styles.videoButton}>
              <Play size={20} color="#fff" />
              <Text style={styles.videoButtonText}>Video</Text>
            </TouchableOpacity>
          )}
          
          {renderImagePagination()}
          
          {product.discount > 0 && (
            <View style={styles.discountBadge}>
              <Text style={styles.discountText}>{product.discount}% OFF</Text>
            </View>
          )}
        </View>

        {/* Product Info */}
        <View style={styles.productInfo}>
          <Text style={styles.brandName}>{product.brand}</Text>
          <Text style={styles.productName}>{product.name}</Text>
          
          <View style={styles.ratingContainer}>
            <View style={styles.ratingStars}>
              {[1, 2, 3, 4, 5].map((star) => (
                <Star
                  key={star}
                  size={16}
                  color="#FFD700"
                  fill={star <= Math.floor(product.rating) ? "#FFD700" : "none"}
                />
              ))}
            </View>
            <Text style={styles.ratingText}>{product.rating}</Text>
            <Text style={styles.reviewsText}>({product.reviews} reviews)</Text>
            <Text style={styles.reviewsLink}>See all reviews</Text>
          </View>
          
          <View style={styles.priceContainer}>
            <Text style={styles.currentPrice}>₹{product.price}</Text>
            <Text style={styles.originalPrice}>₹{product.originalPrice}</Text>
            <Text style={styles.savingsText}>You save ₹{product.originalPrice - product.price}</Text>
          </View>
          
          {/* Stock Status */}
          <View style={styles.stockContainer}>
            <View style={[styles.stockIndicator, { backgroundColor: product.inStock ? '#10B981' : '#EF4444' }]} />
            <Text style={[styles.stockText, { color: product.inStock ? '#10B981' : '#EF4444' }]}>
              {product.inStock ? `In Stock (${product.stockCount} left)` : 'Out of Stock'}
            </Text>
          </View>
          
          <View style={styles.coinsContainer}>
            <Award size={16} color="#FFD700" />
            <Text style={styles.coinsText}>Earn {product.coins} Aavak Coins on this purchase</Text>
          </View>
          
          {/* Seller Info */}
          <View style={styles.sellerContainer}>
            <Text style={styles.sellerLabel}>Sold by</Text>
            <Text style={styles.sellerName}>{product.seller}</Text>
            <View style={styles.sellerRating}>
              <Star size={12} color="#FFD700" fill="#FFD700" />
              <Text style={styles.sellerRatingText}>{product.sellerRating}</Text>
            </View>
          </View>
        </View>

        {/* Offers Section */}
        <View style={styles.offersContainer}>
          <Text style={styles.offersTitle}>Available Offers</Text>
          {product.offers.slice(0, showAllOffers ? product.offers.length : 2).map((offer, index) => (
            <View key={index} style={styles.offerItem}>
              <View style={styles.offerIcon}>
                <Text style={styles.offerIconText}>%</Text>
              </View>
              <Text style={styles.offerText}>{offer}</Text>
            </View>
          ))}
          {product.offers.length > 2 && (
            <TouchableOpacity onPress={() => setShowAllOffers(!showAllOffers)}>
              <Text style={styles.showMoreOffers}>
                {showAllOffers ? 'Show Less' : `+${product.offers.length - 2} more offers`}
              </Text>
            </TouchableOpacity>
          )}
        </View>

        {/* Highlights */}
        <View style={styles.highlightsContainer}>
          <Text style={styles.highlightsTitle}>Product Highlights</Text>
          <View style={styles.highlightsList}>
            {product.highlights.map((highlight, index) => (
              <View key={index} style={styles.highlightItem}>
                <View style={styles.highlightBullet} />
                <Text style={styles.highlightText}>{highlight}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Color Selection */}
        {product.colors.length > 0 && (
          <View style={styles.selectionContainer}>
            <Text style={styles.selectionTitle}>Color: {selectedColor?.name}</Text>
            <View style={styles.colorOptions}>
              {product.colors.map((color, index) => (
                <TouchableOpacity
                  key={index}
                  style={[
                    styles.colorOption,
                    { backgroundColor: color.code },
                    selectedColor?.name === color.name && styles.selectedColorOption
                  ]}
                  onPress={() => setSelectedColor(color)}
                >
                  {selectedColor?.name === color.name && (
                    <View style={styles.colorCheckmark}>
                      <Text style={styles.colorCheckmarkText}>✓</Text>
                    </View>
                  )}
                </TouchableOpacity>
              ))}
            </View>
          </View>
        )}

        {/* Quantity Selection */}
        <View style={styles.selectionContainer}>
          <Text style={styles.selectionTitle}>Quantity</Text>
          <View style={styles.quantityContainer}>
            <TouchableOpacity
              style={styles.quantityButton}
              onPress={() => setQuantity(Math.max(1, quantity - 1))}
            >
              <Minus size={16} color="#666" />
            </TouchableOpacity>
            <Text style={styles.quantityText}>{quantity}</Text>
            <TouchableOpacity
              style={styles.quantityButton}
              onPress={() => setQuantity(quantity + 1)}
            >
              <Plus size={16} color="#666" />
            </TouchableOpacity>
          </View>
        </View>

        {/* Delivery Info */}
        <View style={styles.deliveryContainer}>
          <Text style={styles.deliveryTitle}>Delivery Information</Text>
          <View style={styles.deliveryItem}>
            <Truck size={20} color="#10B981" />
            <View style={styles.deliveryTextContainer}>
              <Text style={styles.deliveryText}>
                {product.freeDelivery ? 'Free Delivery' : 'Standard Delivery'}
              </Text>
              <Text style={styles.deliverySubtext}>
                Get it by {product.deliveryDate}
              </Text>
            </View>
          </View>
          <View style={styles.deliveryItem}>
            <RotateCcw size={20} color="#3B82F6" />
            <View style={styles.deliveryTextContainer}>
              <Text style={styles.deliveryText}>Easy Returns</Text>
              <Text style={styles.deliverySubtext}>{product.returnPolicy}</Text>
            </View>
          </View>
          <View style={styles.deliveryItem}>
            <Shield size={20} color="#8B5CF6" />
            <View style={styles.deliveryTextContainer}>
              <Text style={styles.deliveryText}>Warranty</Text>
              <Text style={styles.deliverySubtext}>{product.warranty}</Text>
            </View>
          </View>
        </View>

        {/* Product Details Tabs */}
        <View style={styles.tabsContainer}>
          <View style={styles.tabsHeader}>
            {['description', 'specifications', 'reviews', 'qa'].map((tab) => (
              <TouchableOpacity
                key={tab}
                style={[styles.tab, activeTab === tab && styles.activeTab]}
                onPress={() => setActiveTab(tab as any)}
              >
                <Text style={[styles.tabText, activeTab === tab && styles.activeTabText]}>
                  {tab === 'qa' ? 'Q&A' : tab.charAt(0).toUpperCase() + tab.slice(1)}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          <View style={styles.tabContent}>
            {activeTab === 'description' && (
              <View>
                <Text style={styles.descriptionText}>{product.description}</Text>
                <Text style={styles.featuresTitle}>Key Features:</Text>
                {product.features.map((feature, index) => (
                  <Text key={index} style={styles.featureItem}>• {feature}</Text>
                ))}
              </View>
            )}

            {activeTab === 'specifications' && (
              <View>
                {Object.entries(product.specifications).map(([key, value]) => (
                  <View key={key} style={styles.specificationRow}>
                    <Text style={styles.specificationKey}>{key}</Text>
                    <Text style={styles.specificationValue}>{value}</Text>
                  </View>
                ))}
              </View>
            )}

            {activeTab === 'reviews' && (
              <View>
                <View style={styles.reviewsHeader}>
                  <Text style={styles.reviewsTitle}>Customer Reviews</Text>
                  <TouchableOpacity 
                    style={styles.filterReviewsButton}
                    onPress={() => setShowReviewFilters(true)}
                  >
                    <Filter size={16} color="#FF6B35" />
                    <Text style={styles.filterReviewsText}>Filter</Text>
                  </TouchableOpacity>
                </View>
                
                <View style={styles.reviewsSummary}>
                  <View style={styles.overallRating}>
                    <Text style={styles.overallRatingNumber}>{product.rating}</Text>
                    <View style={styles.overallRatingStars}>
                      {[1, 2, 3, 4, 5].map((star) => (
                        <Star
                          key={star}
                          size={16}
                          color="#FFD700"
                          fill={star <= Math.floor(product.rating) ? "#FFD700" : "none"}
                        />
                      ))}
                    </View>
                    <Text style={styles.overallRatingText}>Based on {product.reviews} reviews</Text>
                  </View>
                  
                  <TouchableOpacity style={styles.writeReviewButton}>
                    <Text style={styles.writeReviewText}>Write Review</Text>
                  </TouchableOpacity>
                </View>
                
                <FlatList
                  data={filteredReviews}
                  renderItem={renderReview}
                  keyExtractor={(item) => item.id}
                  scrollEnabled={false}
                  ListEmptyComponent={() => (
                    <View style={styles.noReviewsContainer}>
                      <Text style={styles.noReviewsText}>No reviews match your filter</Text>
                    </View>
                  )}
                />
              </View>
            )}
            
            {activeTab === 'qa' && (
              <View>
                <View style={styles.qaHeader}>
                  <Text style={styles.qaTitle}>Frequently Asked Questions</Text>
                  <TouchableOpacity style={styles.askQuestionButton}>
                    <Text style={styles.askQuestionText}>Ask Question</Text>
                  </TouchableOpacity>
                </View>
                
                <FlatList
                  data={product.faqs}
                  renderItem={renderFAQ}
                  keyExtractor={(item, index) => index.toString()}
                  scrollEnabled={false}
                />
              </View>
            )}
          </View>
        </View>

        {/* Related Products */}
        <View style={styles.relatedContainer}>
          <Text style={styles.relatedTitle}>You might also like</Text>
          <FlatList
            data={relatedProducts}
            renderItem={renderRelatedProduct}
            keyExtractor={(item) => item.id}
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.relatedProductsList}
          />
        </View>
      </ScrollView>

      {/* Bottom Action Bar */}
      <View style={styles.bottomBar}>
        <TouchableOpacity style={styles.addToCartButton}>
          <ShoppingCart size={20} color="#fff" />
          <Text style={styles.addToCartText}>Add to Cart</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.buyNowButton}>
          <Text style={styles.buyNowText}>Buy Now</Text>
        </TouchableOpacity>
      </View>
      
      <ImageModal />
      <ReviewFiltersModal />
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
    paddingVertical: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  headerButton: {
    padding: 8,
  },
  headerActions: {
    flexDirection: 'row',
  },
  content: {
    flex: 1,
  },
  imageContainer: {
    position: 'relative',
    height: 300,
  },
  productImage: {
    width: width,
    height: 300,
    resizeMode: 'cover',
  },
  zoomButton: {
    position: 'absolute',
    top: 16,
    right: 16,
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    borderRadius: 20,
    padding: 8,
  },
  videoButton: {
    position: 'absolute',
    top: 16,
    right: 60,
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 8,
    flexDirection: 'row',
    alignItems: 'center',
  },
  videoButtonText: {
    color: '#fff',
    fontSize: 12,
    marginLeft: 4,
  },
  imagePagination: {
    position: 'absolute',
    bottom: 16,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'center',
  },
  paginationDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: 'rgba(255, 255, 255, 0.5)',
    marginHorizontal: 4,
  },
  activePaginationDot: {
    backgroundColor: '#fff',
  },
  discountBadge: {
    position: 'absolute',
    top: 16,
    left: 16,
    backgroundColor: '#FF6B35',
    borderRadius: 6,
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  discountText: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#fff',
  },
  imageModalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.9)',
    justifyContent: 'center',
  },
  imageModalClose: {
    position: 'absolute',
    top: 50,
    right: 20,
    zIndex: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderRadius: 20,
    padding: 10,
  },
  imageModalCloseText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  modalImage: {
    width: width,
    height: width,
    resizeMode: 'contain',
  },
  productInfo: {
    backgroundColor: '#fff',
    padding: 16,
    marginBottom: 8,
  },
  brandName: {
    fontSize: 14,
    color: '#6B7280',
    marginBottom: 4,
  },
  productName: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1F2937',
    marginBottom: 8,
    lineHeight: 26,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  ratingStars: {
    flexDirection: 'row',
    marginRight: 8,
  },
  ratingText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#374151',
    marginRight: 8,
  },
  reviewsText: {
    fontSize: 14,
    color: '#6B7280',
    marginRight: 8,
  },
  reviewsLink: {
    fontSize: 14,
    color: '#FF6B35',
    textDecorationLine: 'underline',
  },
  priceContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  currentPrice: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1F2937',
    marginRight: 12,
  },
  originalPrice: {
    fontSize: 16,
    color: '#9CA3AF',
    textDecorationLine: 'line-through',
    marginRight: 12,
  },
  savingsText: {
    fontSize: 14,
    color: '#10B981',
    fontWeight: '600',
  },
  stockContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  stockIndicator: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 8,
  },
  stockText: {
    fontSize: 14,
    fontWeight: '600',
  },
  coinsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF7ED',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 8,
    marginBottom: 12,
  },
  coinsText: {
    fontSize: 14,
    color: '#EA580C',
    fontWeight: '600',
    marginLeft: 8,
  },
  sellerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#E5E7EB',
  },
  sellerLabel: {
    fontSize: 14,
    color: '#6B7280',
    marginRight: 8,
  },
  sellerName: {
    fontSize: 14,
    color: '#1F2937',
    fontWeight: '600',
    marginRight: 8,
  },
  sellerRating: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  sellerRatingText: {
    fontSize: 12,
    color: '#374151',
    marginLeft: 4,
  },
  offersContainer: {
    backgroundColor: '#fff',
    padding: 16,
    marginBottom: 8,
  },
  offersTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1F2937',
    marginBottom: 12,
  },
  offerItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  offerIcon: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#10B981',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  offerIconText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: 'bold',
  },
  offerText: {
    fontSize: 14,
    color: '#374151',
    flex: 1,
  },
  showMoreOffers: {
    fontSize: 14,
    color: '#FF6B35',
    fontWeight: '600',
    textAlign: 'center',
    marginTop: 8,
  },
  highlightsContainer: {
    backgroundColor: '#fff',
    padding: 16,
    marginBottom: 8,
  },
  highlightsTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1F2937',
    marginBottom: 12,
  },
  highlightsList: {
    gap: 8,
  },
  highlightItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  highlightBullet: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#FF6B35',
    marginRight: 12,
  },
  highlightText: {
    fontSize: 14,
    color: '#374151',
  },
  selectionContainer: {
    backgroundColor: '#fff',
    padding: 16,
    marginBottom: 8,
  },
  selectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1F2937',
    marginBottom: 12,
  },
  colorOptions: {
    flexDirection: 'row',
  },
  colorOption: {
    width: 40,
    height: 40,
    borderRadius: 20,
    marginRight: 12,
    borderWidth: 2,
    borderColor: '#E5E7EB',
    justifyContent: 'center',
    alignItems: 'center',
  },
  selectedColorOption: {
    borderColor: '#FF6B35',
    borderWidth: 3,
  },
  colorCheckmark: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  colorCheckmarkText: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#10B981',
  },
  quantityContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  quantityButton: {
    width: 36,
    height: 36,
    borderRadius: 6,
    backgroundColor: '#F3F4F6',
    justifyContent: 'center',
    alignItems: 'center',
  },
  quantityText: {
    fontSize: 18,
    fontWeight: '600',
    marginHorizontal: 20,
    minWidth: 30,
    textAlign: 'center',
  },
  deliveryContainer: {
    backgroundColor: '#fff',
    padding: 16,
    marginBottom: 8,
  },
  deliveryTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1F2937',
    marginBottom: 12,
  },
  deliveryItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  deliveryTextContainer: {
    marginLeft: 12,
  },
  deliveryText: {
    fontSize: 14,
    color: '#1F2937',
    fontWeight: '600',
    marginBottom: 2,
  },
  deliverySubtext: {
    fontSize: 12,
    color: '#6B7280',
  },
  tabsContainer: {
    backgroundColor: '#fff',
    marginBottom: 8,
  },
  tabsHeader: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  tab: {
    flex: 1,
    paddingVertical: 16,
    alignItems: 'center',
  },
  activeTab: {
    borderBottomWidth: 2,
    borderBottomColor: '#FF6B35',
  },
  tabText: {
    fontSize: 14,
    color: '#6B7280',
    fontWeight: '600',
  },
  activeTabText: {
    color: '#FF6B35',
  },
  tabContent: {
    padding: 16,
  },
  descriptionText: {
    fontSize: 16,
    color: '#374151',
    lineHeight: 24,
    marginBottom: 16,
  },
  featuresTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1F2937',
    marginBottom: 8,
  },
  featureItem: {
    fontSize: 14,
    color: '#374151',
    marginBottom: 4,
    lineHeight: 20,
  },
  specificationRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  specificationKey: {
    fontSize: 14,
    color: '#6B7280',
    flex: 1,
  },
  specificationValue: {
    fontSize: 14,
    color: '#1F2937',
    fontWeight: '600',
    flex: 1,
    textAlign: 'right',
  },
  reviewsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  reviewsTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1F2937',
  },
  filterReviewsButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderWidth: 1,
    borderColor: '#FF6B35',
    borderRadius: 6,
  },
  filterReviewsText: {
    fontSize: 14,
    color: '#FF6B35',
    fontWeight: '600',
    marginLeft: 4,
  },
  reviewsSummary: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  overallRating: {
    alignItems: 'center',
  },
  overallRatingNumber: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#1F2937',
    marginBottom: 4,
  },
  overallRatingStars: {
    flexDirection: 'row',
    marginBottom: 4,
  },
  overallRatingText: {
    fontSize: 12,
    color: '#6B7280',
  },
  writeReviewButton: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderWidth: 1,
    borderColor: '#FF6B35',
    borderRadius: 6,
  },
  writeReviewText: {
    fontSize: 14,
    color: '#FF6B35',
    fontWeight: '600',
  },
  noReviewsContainer: {
    paddingVertical: 40,
    alignItems: 'center',
  },
  noReviewsText: {
    fontSize: 16,
    color: '#9CA3AF',
  },
  reviewCard: {
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
    paddingBottom: 16,
    marginBottom: 16,
  },
  reviewHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  reviewUser: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  reviewUserImage: {
    width: 40,
    height: 40,
    borderRadius: 20,
    marginRight: 12,
  },
  reviewUserInfo: {
    flex: 1,
  },
  reviewUserNameContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 2,
  },
  reviewUserName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1F2937',
    marginRight: 8,
  },
  verifiedBadge: {
    backgroundColor: '#10B981',
    borderRadius: 4,
    paddingHorizontal: 4,
    paddingVertical: 2,
  },
  verifiedText: {
    fontSize: 8,
    color: '#fff',
    fontWeight: '600',
  },
  reviewDate: {
    fontSize: 12,
    color: '#6B7280',
  },
  reviewMenuButton: {
    padding: 4,
  },
  reviewMenuText: {
    fontSize: 16,
    color: '#9CA3AF',
  },
  reviewRating: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  reviewTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1F2937',
    marginLeft: 8,
  },
  reviewComment: {
    fontSize: 14,
    color: '#374151',
    lineHeight: 20,
    marginBottom: 8,
  },
  reviewImages: {
    marginBottom: 12,
  },
  reviewImage: {
    width: 80,
    height: 80,
    borderRadius: 8,
    marginRight: 8,
  },
  reviewActions: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  helpfulButton: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 20,
  },
  helpfulText: {
    fontSize: 12,
    color: '#6B7280',
    marginLeft: 4,
  },
  replyButton: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  replyText: {
    fontSize: 12,
    color: '#6B7280',
    marginLeft: 4,
  },
  qaHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  qaTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1F2937',
  },
  askQuestionButton: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderWidth: 1,
    borderColor: '#FF6B35',
    borderRadius: 6,
  },
  askQuestionText: {
    fontSize: 14,
    color: '#FF6B35',
    fontWeight: '600',
  },
  faqItem: {
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
    paddingVertical: 12,
  },
  faqQuestion: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  faqQuestionText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1F2937',
    flex: 1,
    marginRight: 12,
  },
  faqChevron: {
    transform: [{ rotate: '0deg' }],
  },
  faqChevronExpanded: {
    transform: [{ rotate: '180deg' }],
  },
  faqAnswer: {
    fontSize: 14,
    color: '#6B7280',
    lineHeight: 20,
    marginTop: 12,
    paddingRight: 32,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  reviewFiltersModal: {
    backgroundColor: '#fff',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    maxHeight: '60%',
  },
  reviewFiltersHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  reviewFiltersTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1F2937',
  },
  closeButton: {
    fontSize: 20,
    color: '#6B7280',
  },
  reviewFilterOption: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  reviewFilterText: {
    fontSize: 16,
    color: '#374151',
  },
  selectedReviewFilter: {
    color: '#FF6B35',
    fontWeight: '600',
  },
  checkmark: {
    fontSize: 16,
    color: '#FF6B35',
    fontWeight: 'bold',
  },
  relatedContainer: {
    backgroundColor: '#fff',
    padding: 16,
    marginBottom: 100,
  },
  relatedTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1F2937',
    marginBottom: 16,
  },
  relatedProductsList: {
    paddingRight: 16,
  },
  relatedProductCard: {
    width: 140,
    marginRight: 12,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 8,
    padding: 8,
  },
  relatedProductImage: {
    width: '100%',
    height: 100,
    borderRadius: 6,
    marginBottom: 8,
  },
  relatedProductName: {
    fontSize: 12,
    color: '#374151',
    marginBottom: 4,
    height: 32,
  },
  relatedProductRating: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  relatedProductRatingText: {
    fontSize: 11,
    color: '#374151',
    marginLeft: 4,
  },
  relatedProductPrice: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  relatedProductCurrentPrice: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#1F2937',
    marginRight: 4,
  },
  relatedProductOriginalPrice: {
    fontSize: 11,
    color: '#9CA3AF',
    textDecorationLine: 'line-through',
  },
  bottomBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: '#fff',
    paddingHorizontal: 16,
    paddingVertical: 12,
    flexDirection: 'row',
    borderTopWidth: 1,
    borderTopColor: '#E5E7EB',
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  addToCartButton: {
    flex: 1,
    backgroundColor: '#FF6B35',
    borderRadius: 8,
    paddingVertical: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 8,
  },
  addToCartText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#fff',
    marginLeft: 8,
  },
  buyNowButton: {
    flex: 1,
    backgroundColor: '#1F2937',
    borderRadius: 8,
    paddingVertical: 14,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 8,
  },
  buyNowText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#fff',
  },
});