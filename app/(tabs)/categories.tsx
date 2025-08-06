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
  Dimensions,
} from 'react-native';
import { ChevronRight, Search } from 'lucide-react-native';
import { router } from 'expo-router';

const { width } = Dimensions.get('window');

const mainCategories = [
  {
    id: '1',
    name: 'Fashion',
    image: 'https://images.pexels.com/photos/1536619/pexels-photo-1536619.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop',
    subcategories: [
      { name: 'Men', image: 'https://images.pexels.com/photos/1043474/pexels-photo-1043474.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&fit=crop' },
      { name: 'Women', image: 'https://images.pexels.com/photos/1536619/pexels-photo-1536619.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&fit=crop' },
      { name: 'Kids', image: 'https://images.pexels.com/photos/1620760/pexels-photo-1620760.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&fit=crop' },
      { name: 'Accessories', image: 'https://images.pexels.com/photos/1152077/pexels-photo-1152077.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&fit=crop' },
    ],
  },
  {
    id: '2',
    name: 'Electronics',
    image: 'https://images.pexels.com/photos/356056/pexels-photo-356056.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop',
    subcategories: [
      { name: 'Smartphones', image: 'https://images.pexels.com/photos/404280/pexels-photo-404280.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&fit=crop' },
      { name: 'Laptops', image: 'https://images.pexels.com/photos/205421/pexels-photo-205421.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&fit=crop' },
      { name: 'Audio', image: 'https://images.pexels.com/photos/3394650/pexels-photo-3394650.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&fit=crop' },
      { name: 'Gaming', image: 'https://images.pexels.com/photos/3945683/pexels-photo-3945683.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&fit=crop' },
    ],
  },
  {
    id: '3',
    name: 'Home & Kitchen',
    image: 'https://images.pexels.com/photos/1129413/pexels-photo-1129413.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop',
    subcategories: [
      { name: 'Furniture', image: 'https://images.pexels.com/photos/1350789/pexels-photo-1350789.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&fit=crop' },
      { name: 'Appliances', image: 'https://images.pexels.com/photos/4108715/pexels-photo-4108715.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&fit=crop' },
      { name: 'Decor', image: 'https://images.pexels.com/photos/1129413/pexels-photo-1129413.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&fit=crop' },
      { name: 'Kitchen', image: 'https://images.pexels.com/photos/1599791/pexels-photo-1599791.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&fit=crop' },
    ],
  },
  {
    id: '4',
    name: 'Beauty',
    image: 'https://images.pexels.com/photos/2533266/pexels-photo-2533266.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop',
    subcategories: [
      { name: 'Skincare', image: 'https://images.pexels.com/photos/3685530/pexels-photo-3685530.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&fit=crop' },
      { name: 'Makeup', image: 'https://images.pexels.com/photos/2533266/pexels-photo-2533266.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&fit=crop' },
      { name: 'Hair Care', image: 'https://images.pexels.com/photos/3993449/pexels-photo-3993449.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&fit=crop' },
      { name: 'Fragrances', image: 'https://images.pexels.com/photos/965989/pexels-photo-965989.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&fit=crop' },
    ],
  },
  {
    id: '5',
    name: 'Sports',
    image: 'https://images.pexels.com/photos/2529148/pexels-photo-2529148.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop',
    subcategories: [
      { name: 'Fitness', image: 'https://images.pexels.com/photos/416717/pexels-photo-416717.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&fit=crop' },
      { name: 'Outdoor', image: 'https://images.pexels.com/photos/1365425/pexels-photo-1365425.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&fit=crop' },
      { name: 'Sports Wear', image: 'https://images.pexels.com/photos/2529148/pexels-photo-2529148.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&fit=crop' },
      { name: 'Equipment', image: 'https://images.pexels.com/photos/863988/pexels-photo-863988.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&fit=crop' },
    ],
  },
];

const featuredProducts = [
  {
    id: '1',
    name: 'Trending in Fashion',
    image: 'https://images.pexels.com/photos/1536619/pexels-photo-1536619.jpeg?auto=compress&cs=tinysrgb&w=400&h=200&fit=crop',
    discount: 'Up to 70% OFF',
  },
  {
    id: '2',
    name: 'Electronics Sale',
    image: 'https://images.pexels.com/photos/356056/pexels-photo-356056.jpeg?auto=compress&cs=tinysrgb&w=400&h=200&fit=crop',
    discount: 'Up to 50% OFF',
  },
];

export default function CategoriesScreen() {
  const [selectedCategory, setSelectedCategory] = useState(mainCategories[0]);

  const renderMainCategory = ({ item }: { item: any }) => (
    <TouchableOpacity
      style={[
        styles.mainCategoryItem,
        selectedCategory.id === item.id && styles.selectedMainCategory
      ]}
      onPress={() => {
        setSelectedCategory(item);
      }}
    >
      <Image source={{ uri: item.image }} style={styles.mainCategoryImage} />
      <Text style={[
        styles.mainCategoryText,
        selectedCategory.id === item.id && styles.selectedMainCategoryText
      ]}>
        {item.name}
      </Text>
    </TouchableOpacity>
  );

  const renderSubcategory = ({ item }: { item: any }) => (
    <TouchableOpacity 
      style={styles.subcategoryCard}
      onPress={() => router.push(`/products/category/${item.name.toLowerCase().replace(/\s+/g, '-')}`)}
    >
      <Image source={{ uri: item.image }} style={styles.subcategoryImage} />
      <Text style={styles.subcategoryName}>{item.name}</Text>
      <ChevronRight size={16} color="#9CA3AF" />
    </TouchableOpacity>
  );

  const renderFeatured = ({ item }: { item: any }) => (
    <TouchableOpacity style={styles.featuredCard}>
      <Image source={{ uri: item.image }} style={styles.featuredImage} />
      <View style={styles.featuredOverlay}>
        <Text style={styles.featuredName}>{item.name}</Text>
        <Text style={styles.featuredDiscount}>{item.discount}</Text>
      </View>
    </TouchableOpacity>
  );

  const renderCategory = ({ item }: { item: any }) => (
    <TouchableOpacity style={styles.categoryCard}>
      <View style={styles.categoryHeader}>
        <View style={styles.categoryInfo}>
          <Text style={styles.categoryIcon}>📦</Text>
          <Text style={styles.categoryName}>{item.name}</Text>
        </View>
        <ChevronRight size={20} color="#9CA3AF" />
      </View>
      <View style={styles.subcategoriesContainer}>
        {item.subcategories.map((sub: any, index: number) => (
          <TouchableOpacity key={index} style={styles.subcategoryItem}>
            <Text style={styles.subcategoryText}>{sub.name}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>Categories</Text>
        <TouchableOpacity style={styles.searchButton}>
          <Search size={24} color="#1F2937" />
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
         <>
        {/* Featured Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Featured Collections</Text>
          <FlatList
            data={featuredProducts}
            renderItem={renderFeatured}
            keyExtractor={(item) => item.id}
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.featuredList}
          />
        </View>

        {/* Categories List */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>All Categories</Text>
          <FlatList
            data={mainCategories}
            renderItem={renderCategory}
            keyExtractor={(item) => item.id}
            scrollEnabled={false}
          />
        </View>

        {/* Quick Access */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Quick Access</Text>
          <View style={styles.quickAccessGrid}>
            <TouchableOpacity style={styles.quickAccessItem}>
              <Text style={styles.quickAccessIcon}>🔥</Text>
              <Text style={styles.quickAccessText}>Best Sellers</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.quickAccessItem}>
              <Text style={styles.quickAccessIcon}>⭐</Text>
              <Text style={styles.quickAccessText}>Top Rated</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.quickAccessItem}>
              <Text style={styles.quickAccessIcon}>💰</Text>
              <Text style={styles.quickAccessText}>Best Deals</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.quickAccessItem}>
              <Text style={styles.quickAccessIcon}>🆕</Text>
              <Text style={styles.quickAccessText}>New Arrivals</Text>
            </TouchableOpacity>
          </View>
        </View>
           
      </>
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
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1F2937',
  },
  searchButton: {
    padding: 8,
  },
  contentContainer: {
    flex: 1,
    flexDirection: 'row',
  },
  leftPanel: {
    width: 120,
    backgroundColor: '#fff',
    borderRightWidth: 1,
    borderRightColor: '#E5E7EB',
  },
  rightPanel: {
    flex: 1,
    backgroundColor: '#F8F9FA',
  },
  mainCategoryItem: {
    padding: 16,
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  selectedMainCategory: {
    backgroundColor: '#F3F4F6',
  },
  mainCategoryImage: {
    width: 40,
    height: 40,
    borderRadius: 20,
    marginBottom: 8,
  },
  mainCategoryText: {
    fontSize: 12,
    color: '#6B7280',
    textAlign: 'center',
  },
  selectedMainCategoryText: {
    color: '#1F2937',
    fontWeight: '600',
  },
  subcategoryTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1F2937',
    padding: 16,
  },
  subcategoryCard: {
    backgroundColor: '#fff',
    marginHorizontal: 16,
    marginBottom: 8,
    borderRadius: 12,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    elevation: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  subcategoryImage: {
    width: 50,
    height: 50,
    borderRadius: 25,
    marginRight: 16,
  },
  subcategoryName: {
    flex: 1,
    fontSize: 16,
    fontWeight: '600',
    color: '#1F2937',
  },
  section: {
    marginTop: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1F2937',
    marginHorizontal: 16,
    marginBottom: 16,
  },
  featuredList: {
    paddingHorizontal: 16,
  },
  featuredCard: {
    width: 280,
    height: 120,
    borderRadius: 12,
    overflow: 'hidden',
    marginRight: 16,
    position: 'relative',
  },
  featuredImage: {
    width: '100%',
    height: '100%',
  },
  featuredOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    padding: 12,
  },
  featuredName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 4,
  },
  featuredDiscount: {
    fontSize: 14,
    color: '#FFD700',
    fontWeight: '600',
  },
  categoryCard: {
    backgroundColor: '#fff',
    marginHorizontal: 16,
    marginBottom: 8,
    borderRadius: 12,
    padding: 16,
    elevation: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  categoryHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  categoryInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  categoryIcon: {
    fontSize: 24,
    marginRight: 12,
  },
  categoryName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1F2937',
  },
  subcategoriesContainer: {
    marginTop: 16,
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: '#E5E7EB',
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  subcategoryItem: {
    paddingVertical: 8,
    paddingHorizontal: 12,
    backgroundColor: '#F3F4F6',
    borderRadius: 8,
    marginBottom: 8,
    marginRight: 8,
    alignSelf: 'flex-start',
  },
  subcategoryText: {
    fontSize: 14,
    color: '#374151',
  },
  quickAccessGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 16,
    justifyContent: 'space-between',
  },
  quickAccessItem: {
    width: '48%',
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 20,
    alignItems: 'center',
    marginBottom: 16,
    elevation: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  quickAccessIcon: {
    fontSize: 32,
    marginBottom: 8,
  },
  quickAccessText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#374151',
    textAlign: 'center',
  },
});