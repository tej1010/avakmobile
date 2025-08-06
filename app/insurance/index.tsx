import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  Image,
} from 'react-native';
import { ArrowLeft, Shield, Heart, Car, Chrome as Home, Plane, Users, Calculator, FileText, Phone } from 'lucide-react-native';
import { router } from 'expo-router';

const insuranceTypes = [
  {
    id: 'life',
    name: 'Life Insurance',
    description: 'Secure your family\'s financial future',
    icon: Heart,
    color: '#EF4444',
    backgroundColor: '#FEF2F2',
    features: ['Term Life', 'ULIP', 'Endowment'],
    startingPrice: '₹500/month',
  },
  {
    id: 'health',
    name: 'Health Insurance',
    description: 'Comprehensive medical coverage',
    icon: Shield,
    color: '#10B981',
    backgroundColor: '#ECFDF5',
    features: ['Individual', 'Family Floater', 'Senior Citizen'],
    startingPrice: '₹200/month',
  },
  {
    id: 'motor',
    name: 'Motor Insurance',
    description: 'Complete protection for your vehicle',
    icon: Car,
    color: '#3B82F6',
    backgroundColor: '#EFF6FF',
    features: ['Car Insurance', 'Bike Insurance', 'Commercial'],
    startingPrice: '₹2,500/year',
  },
  {
    id: 'home',
    name: 'Home Insurance',
    description: 'Protect your home and belongings',
    icon: Home,
    color: '#F59E0B',
    backgroundColor: '#FFFBEB',
    features: ['Structure Cover', 'Contents Cover', 'Liability'],
    startingPrice: '₹1,500/year',
  },
];

const quickServices = [
  { id: '1', title: 'Premium Calculator', icon: Calculator, color: '#8B5CF6' },
  { id: '2', title: 'Claim Status', icon: FileText, color: '#06B6D4' },
  { id: '3', title: 'Policy Documents', icon: FileText, color: '#10B981' },
  { id: '4', title: 'Customer Support', icon: Phone, color: '#EF4444' },
];

export default function InsuranceHomeScreen() {
  const renderInsuranceType = (insurance: any) => {
    const IconComponent = insurance.icon;
    return (
      <TouchableOpacity key={insurance.id} style={styles.insuranceCard}>
        <View style={[styles.insuranceHeader, { backgroundColor: insurance.backgroundColor }]}>
          <View style={styles.insuranceIconContainer}>
            <IconComponent size={32} color={insurance.color} />
          </View>
        </View>
        
        <View style={styles.insuranceContent}>
          <Text style={styles.insuranceName}>{insurance.name}</Text>
          <Text style={styles.insuranceDescription}>{insurance.description}</Text>
          
          <View style={styles.featuresContainer}>
            {insurance.features.map((feature: string, index: number) => (
              <View key={index} style={styles.featureTag}>
                <Text style={styles.featureText}>{feature}</Text>
              </View>
            ))}
          </View>
          
          <View style={styles.priceContainer}>
            <Text style={styles.startingText}>Starting from</Text>
            <Text style={styles.priceText}>{insurance.startingPrice}</Text>
          </View>
          
          <TouchableOpacity style={[styles.exploreButton, { backgroundColor: insurance.color }]}>
            <Text style={styles.exploreButtonText}>Get Quote</Text>
          </TouchableOpacity>
        </View>
      </TouchableOpacity>
    );
  };

  const renderQuickService = (service: any) => {
    const IconComponent = service.icon;
    return (
      <TouchableOpacity key={service.id} style={styles.quickServiceCard}>
        <View style={[styles.quickServiceIcon, { backgroundColor: `${service.color}20` }]}>
          <IconComponent size={24} color={service.color} />
        </View>
        <Text style={styles.quickServiceText}>{service.title}</Text>
      </TouchableOpacity>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
            <ArrowLeft size={24} color="#1F2937" />
          </TouchableOpacity>
          <View style={styles.headerContent}>
            <Text style={styles.headerTitle}>Aavak Protect</Text>
            <Text style={styles.headerSubtitle}>Insurance Solutions</Text>
          </View>
        </View>

        {/* Hero Banner */}
        <View style={styles.heroBanner}>
          <Image 
            source={{ uri: 'https://images.pexels.com/photos/5668473/pexels-photo-5668473.jpeg?auto=compress&cs=tinysrgb&w=800&h=200&fit=crop' }} 
            style={styles.heroBannerImage} 
          />
          <View style={styles.heroBannerOverlay}>
            <Text style={styles.heroBannerTitle}>Protection You Can Trust</Text>
            <Text style={styles.heroBannerSubtitle}>Comprehensive insurance solutions for every need</Text>
          </View>
        </View>

        {/* Quick Services */}
        <View style={styles.quickServicesContainer}>
          <Text style={styles.sectionTitle}>Quick Services</Text>
          <View style={styles.quickServicesGrid}>
            {quickServices.map(renderQuickService)}
          </View>
        </View>

        {/* Insurance Types */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Choose Your Protection</Text>
          <Text style={styles.sectionSubtitle}>Tailored insurance plans for every stage of life</Text>
          
          <View style={styles.insuranceGrid}>
            {insuranceTypes.map(renderInsuranceType)}
          </View>
        </View>

        {/* Why Choose Aavak Protect */}
        <View style={styles.whyChooseSection}>
          <Text style={styles.whyChooseTitle}>🛡️ Why Choose Aavak Protect?</Text>
          <View style={styles.benefitsList}>
            <View style={styles.benefitItem}>
              <View style={styles.benefitIcon}>
                <Text style={styles.benefitEmoji}>⚡</Text>
              </View>
              <View style={styles.benefitContent}>
                <Text style={styles.benefitTitle}>Instant Policy</Text>
                <Text style={styles.benefitDescription}>Get covered in minutes, not days</Text>
              </View>
            </View>
            
            <View style={styles.benefitItem}>
              <View style={styles.benefitIcon}>
                <Text style={styles.benefitEmoji}>💰</Text>
              </View>
              <View style={styles.benefitContent}>
                <Text style={styles.benefitTitle}>Best Prices</Text>
                <Text style={styles.benefitDescription}>Compare and choose the best rates</Text>
              </View>
            </View>
            
            <View style={styles.benefitItem}>
              <View style={styles.benefitIcon}>
                <Text style={styles.benefitEmoji}>🎯</Text>
              </View>
              <View style={styles.benefitContent}>
                <Text style={styles.benefitTitle}>Easy Claims</Text>
                <Text style={styles.benefitDescription}>Hassle-free claim settlement process</Text>
              </View>
            </View>
            
            <View style={styles.benefitItem}>
              <View style={styles.benefitIcon}>
                <Text style={styles.benefitEmoji}>🏆</Text>
              </View>
              <View style={styles.benefitContent}>
                <Text style={styles.benefitTitle}>Earn Coins</Text>
                <Text style={styles.benefitDescription}>Get rewarded for every policy purchase</Text>
              </View>
            </View>
          </View>
        </View>

        {/* Customer Support */}
        <View style={styles.supportSection}>
          <Text style={styles.supportTitle}>Need Help?</Text>
          <Text style={styles.supportDescription}>
            Our insurance experts are here to help you choose the right coverage
          </Text>
          <View style={styles.supportActions}>
            <TouchableOpacity style={styles.supportButton}>
              <Phone size={16} color="#fff" />
              <Text style={styles.supportButtonText}>Call Expert</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.supportButton, styles.secondarySupportButton]}>
              <Text style={[styles.supportButtonText, styles.secondarySupportButtonText]}>Chat Now</Text>
            </TouchableOpacity>
          </View>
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
    paddingVertical: 16,
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  backButton: {
    marginRight: 16,
  },
  headerContent: {
    flex: 1,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1F2937',
  },
  headerSubtitle: {
    fontSize: 14,
    color: '#6B7280',
  },
  heroBanner: {
    marginHorizontal: 16,
    marginTop: 16,
    borderRadius: 16,
    overflow: 'hidden',
    height: 140,
    position: 'relative',
  },
  heroBannerImage: {
    width: '100%',
    height: '100%',
  },
  heroBannerOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    padding: 16,
  },
  heroBannerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 4,
  },
  heroBannerSubtitle: {
    fontSize: 14,
    color: '#E5E7EB',
  },
  quickServicesContainer: {
    marginTop: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1F2937',
    marginHorizontal: 16,
    marginBottom: 16,
  },
  sectionSubtitle: {
    fontSize: 14,
    color: '#6B7280',
    marginHorizontal: 16,
    marginBottom: 20,
  },
  quickServicesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 16,
    gap: 12,
  },
  quickServiceCard: {
    width: '48%',
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    elevation: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  quickServiceIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  quickServiceText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#374151',
    textAlign: 'center',
  },
  section: {
    marginTop: 32,
  },
  insuranceGrid: {
    paddingHorizontal: 16,
  },
  insuranceCard: {
    backgroundColor: '#fff',
    borderRadius: 16,
    marginBottom: 16,
    overflow: 'hidden',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  insuranceHeader: {
    height: 80,
    justifyContent: 'center',
    alignItems: 'center',
  },
  insuranceIconContainer: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  insuranceContent: {
    padding: 16,
  },
  insuranceName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1F2937',
    marginBottom: 4,
  },
  insuranceDescription: {
    fontSize: 14,
    color: '#6B7280',
    marginBottom: 12,
  },
  featuresContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 12,
    gap: 6,
  },
  featureTag: {
    backgroundColor: '#F3F4F6',
    borderRadius: 12,
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  featureText: {
    fontSize: 11,
    color: '#374151',
    fontWeight: '600',
  },
  priceContainer: {
    marginBottom: 16,
  },
  startingText: {
    fontSize: 12,
    color: '#6B7280',
  },
  priceText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1F2937',
  },
  exploreButton: {
    borderRadius: 8,
    paddingVertical: 10,
    alignItems: 'center',
  },
  exploreButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#fff',
  },
  whyChooseSection: {
    backgroundColor: '#fff',
    marginHorizontal: 16,
    marginTop: 32,
    borderRadius: 16,
    padding: 20,
    elevation: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  whyChooseTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1F2937',
    marginBottom: 16,
    textAlign: 'center',
  },
  benefitsList: {
    gap: 16,
  },
  benefitItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  benefitIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#F3F4F6',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  benefitEmoji: {
    fontSize: 20,
  },
  benefitContent: {
    flex: 1,
  },
  benefitTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1F2937',
    marginBottom: 2,
  },
  benefitDescription: {
    fontSize: 14,
    color: '#6B7280',
  },
  supportSection: {
    backgroundColor: '#3B82F6',
    marginHorizontal: 16,
    marginTop: 24,
    marginBottom: 20,
    borderRadius: 16,
    padding: 20,
    alignItems: 'center',
  },
  supportTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 8,
  },
  supportDescription: {
    fontSize: 14,
    color: '#DBEAFE',
    textAlign: 'center',
    marginBottom: 16,
    lineHeight: 20,
  },
  supportActions: {
    flexDirection: 'row',
    gap: 12,
  },
  supportButton: {
    backgroundColor: '#fff',
    borderRadius: 8,
    paddingVertical: 10,
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  supportButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#3B82F6',
  },
  secondarySupportButton: {
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: '#fff',
  },
  secondarySupportButtonText: {
    color: '#fff',
  },
});