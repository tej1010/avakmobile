import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  RefreshControl,
} from 'react-native';
import { ArrowLeft, Package, Truck, MapPin, Phone, Clock, CircleCheck as CheckCircle, CircleAlert as AlertCircle, Navigation } from 'lucide-react-native';
import { router, useLocalSearchParams } from 'expo-router';

const trackingData = {
  orderId: 'ORD002',
  trackingId: 'TRK987654321',
  status: 'out_for_delivery',
  statusText: 'Out for Delivery',
  estimatedDelivery: '2024-01-23',
  currentLocation: 'Mumbai Distribution Center',
  deliveryPartner: 'Aavak Express',
  deliveryPersonName: 'Rajesh Kumar',
  deliveryPersonPhone: '+91 98765 11111',
  timeline: [
    {
      status: 'Order Placed',
      date: '2024-01-20 10:30 AM',
      location: 'Mumbai',
      description: 'Your order has been placed successfully',
      completed: true,
    },
    {
      status: 'Order Confirmed',
      date: '2024-01-20 11:00 AM',
      location: 'Mumbai',
      description: 'Your order has been confirmed and is being processed',
      completed: true,
    },
    {
      status: 'Shipped',
      date: '2024-01-21 02:00 PM',
      location: 'Mumbai Warehouse',
      description: 'Your order has been shipped from our warehouse',
      completed: true,
    },
    {
      status: 'In Transit',
      date: '2024-01-22 08:00 AM',
      location: 'Delhi Hub',
      description: 'Your package is in transit to the destination city',
      completed: true,
    },
    {
      status: 'Reached Destination City',
      date: '2024-01-22 06:00 PM',
      location: 'Mumbai Distribution Center',
      description: 'Your package has reached the destination city',
      completed: true,
    },
    {
      status: 'Out for Delivery',
      date: '2024-01-23 09:00 AM',
      location: 'Mumbai',
      description: 'Your package is out for delivery',
      completed: true,
      current: true,
    },
    {
      status: 'Delivered',
      date: 'Expected by 6:00 PM',
      location: 'Your Address',
      description: 'Package will be delivered to your address',
      completed: false,
    },
  ],
  deliveryAddress: {
    name: 'Rahul Sharma',
    phone: '+91 98765 43210',
    address: '123, Green Valley Apartments, Bandra West, Mumbai - 400050',
  },
};

export default function TrackOrderScreen() {
  const { orderId } = useLocalSearchParams();
  const [refreshing, setRefreshing] = useState(false);

  const onRefresh = () => {
    setRefreshing(true);
    // Simulate API call
    setTimeout(() => {
      setRefreshing(false);
    }, 2000);
  };

  const getStatusIcon = (status: string, completed: boolean, current: boolean) => {
    if (current) {
      return <Truck size={16} color="#fff" />;
    }
    if (completed) {
      return <CheckCircle size={16} color="#fff" />;
    }
    return <Clock size={16} color="#9CA3AF" />;
  };

  const getStatusColor = (completed: boolean, current: boolean) => {
    if (current) return '#3B82F6';
    if (completed) return '#10B981';
    return '#E5E7EB';
  };

  const renderTimelineItem = ({ item, index }: { item: any, index: number }) => (
    <View style={styles.timelineItem}>
      <View style={styles.timelineLeft}>
        <View style={[
          styles.timelineIcon,
          { backgroundColor: getStatusColor(item.completed, item.current) }
        ]}>
          {getStatusIcon(item.status, item.completed, item.current)}
        </View>
        {index < trackingData.timeline.length - 1 && (
          <View style={[
            styles.timelineLine,
            { backgroundColor: item.completed ? '#10B981' : '#E5E7EB' }
          ]} />
        )}
      </View>
      <View style={styles.timelineContent}>
        <View style={styles.timelineHeader}>
          <Text style={[
            styles.timelineStatus,
            { 
              color: item.current ? '#3B82F6' : item.completed ? '#1F2937' : '#9CA3AF',
              fontWeight: item.current ? 'bold' : '600'
            }
          ]}>
            {item.status}
          </Text>
          {item.current && (
            <View style={styles.currentBadge}>
              <Text style={styles.currentBadgeText}>Current</Text>
            </View>
          )}
        </View>
        <Text style={styles.timelineDate}>{item.date}</Text>
        <Text style={styles.timelineLocation}>{item.location}</Text>
        <Text style={styles.timelineDescription}>{item.description}</Text>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <ArrowLeft size={24} color="#1F2937" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Track Order #{orderId}</Text>
        <TouchableOpacity style={styles.refreshButton} onPress={onRefresh}>
          <Text style={styles.refreshText}>Refresh</Text>
        </TouchableOpacity>
      </View>

      <ScrollView 
        style={styles.content} 
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      >
        {/* Order Status Card */}
        <View style={styles.statusCard}>
          <View style={styles.statusHeader}>
            <View style={styles.statusIcon}>
              <Truck size={24} color="#3B82F6" />
            </View>
            <View style={styles.statusInfo}>
              <Text style={styles.statusText}>{trackingData.statusText}</Text>
              <Text style={styles.statusSubtext}>
                Expected delivery by {new Date(trackingData.estimatedDelivery).toLocaleDateString()}
              </Text>
            </View>
          </View>
          
          <View style={styles.orderInfo}>
            <View style={styles.orderInfoRow}>
              <Text style={styles.orderInfoLabel}>Order ID:</Text>
              <Text style={styles.orderInfoValue}>{trackingData.orderId}</Text>
            </View>
            <View style={styles.orderInfoRow}>
              <Text style={styles.orderInfoLabel}>Tracking ID:</Text>
              <Text style={styles.orderInfoValue}>{trackingData.trackingId}</Text>
            </View>
            <View style={styles.orderInfoRow}>
              <Text style={styles.orderInfoLabel}>Current Location:</Text>
              <Text style={styles.orderInfoValue}>{trackingData.currentLocation}</Text>
            </View>
          </View>
        </View>

        {/* Delivery Partner Info */}
        <View style={styles.deliveryPartnerCard}>
          <View style={styles.deliveryPartnerHeader}>
            <Package size={20} color="#6B7280" />
            <Text style={styles.deliveryPartnerTitle}>Delivery Partner</Text>
          </View>
          
          <View style={styles.deliveryPartnerInfo}>
            <Text style={styles.deliveryPartnerName}>{trackingData.deliveryPartner}</Text>
            {trackingData.deliveryPersonName && (
              <Text style={styles.deliveryPersonName}>
                Delivery Executive: {trackingData.deliveryPersonName}
              </Text>
            )}
          </View>
          
          {trackingData.deliveryPersonPhone && (
            <TouchableOpacity style={styles.callButton}>
              <Phone size={16} color="#3B82F6" />
              <Text style={styles.callButtonText}>Call Delivery Partner</Text>
            </TouchableOpacity>
          )}
        </View>

        {/* Delivery Address */}
        <View style={styles.addressCard}>
          <View style={styles.addressHeader}>
            <MapPin size={20} color="#6B7280" />
            <Text style={styles.addressTitle}>Delivery Address</Text>
          </View>
          
          <View style={styles.addressInfo}>
            <Text style={styles.addressName}>{trackingData.deliveryAddress.name}</Text>
            <Text style={styles.addressPhone}>{trackingData.deliveryAddress.phone}</Text>
            <Text style={styles.addressText}>{trackingData.deliveryAddress.address}</Text>
          </View>
          
          <TouchableOpacity style={styles.mapButton}>
            <Navigation size={16} color="#10B981" />
            <Text style={styles.mapButtonText}>View on Map</Text>
          </TouchableOpacity>
        </View>

        {/* Timeline */}
        <View style={styles.timelineSection}>
          <Text style={styles.timelineTitle}>Order Timeline</Text>
          
          <View style={styles.timeline}>
            {trackingData.timeline.map((item, index) => 
              renderTimelineItem({ item, index })
            )}
          </View>
        </View>

        {/* Help Section */}
        <View style={styles.helpSection}>
          <Text style={styles.helpTitle}>Need Help?</Text>
          <View style={styles.helpOptions}>
            <TouchableOpacity style={styles.helpOption}>
              <AlertCircle size={16} color="#6B7280" />
              <Text style={styles.helpOptionText}>Report an Issue</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.helpOption}>
              <Phone size={16} color="#6B7280" />
              <Text style={styles.helpOptionText}>Contact Support</Text>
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
  refreshButton: {
    padding: 4,
  },
  refreshText: {
    fontSize: 14,
    color: '#FF6B35',
    fontWeight: '600',
  },
  content: {
    flex: 1,
  },
  statusCard: {
    backgroundColor: '#fff',
    marginHorizontal: 16,
    marginTop: 16,
    borderRadius: 12,
    padding: 16,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  statusHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  statusIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#EFF6FF',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  statusInfo: {
    flex: 1,
  },
  statusText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1F2937',
    marginBottom: 2,
  },
  statusSubtext: {
    fontSize: 14,
    color: '#6B7280',
  },
  orderInfo: {
    gap: 8,
  },
  orderInfoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  orderInfoLabel: {
    fontSize: 14,
    color: '#6B7280',
  },
  orderInfoValue: {
    fontSize: 14,
    color: '#1F2937',
    fontWeight: '600',
  },
  deliveryPartnerCard: {
    backgroundColor: '#fff',
    marginHorizontal: 16,
    marginTop: 16,
    borderRadius: 12,
    padding: 16,
    elevation: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  deliveryPartnerHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  deliveryPartnerTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1F2937',
    marginLeft: 8,
  },
  deliveryPartnerInfo: {
    marginBottom: 12,
  },
  deliveryPartnerName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1F2937',
    marginBottom: 4,
  },
  deliveryPersonName: {
    fontSize: 14,
    color: '#6B7280',
  },
  callButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#EFF6FF',
    borderRadius: 8,
    paddingVertical: 10,
    paddingHorizontal: 12,
    alignSelf: 'flex-start',
  },
  callButtonText: {
    fontSize: 14,
    color: '#3B82F6',
    fontWeight: '600',
    marginLeft: 6,
  },
  addressCard: {
    backgroundColor: '#fff',
    marginHorizontal: 16,
    marginTop: 16,
    borderRadius: 12,
    padding: 16,
    elevation: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  addressHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  addressTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1F2937',
    marginLeft: 8,
  },
  addressInfo: {
    marginBottom: 12,
  },
  addressName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1F2937',
    marginBottom: 2,
  },
  addressPhone: {
    fontSize: 14,
    color: '#6B7280',
    marginBottom: 4,
  },
  addressText: {
    fontSize: 14,
    color: '#374151',
    lineHeight: 20,
  },
  mapButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ECFDF5',
    borderRadius: 8,
    paddingVertical: 10,
    paddingHorizontal: 12,
    alignSelf: 'flex-start',
  },
  mapButtonText: {
    fontSize: 14,
    color: '#10B981',
    fontWeight: '600',
    marginLeft: 6,
  },
  timelineSection: {
    backgroundColor: '#fff',
    marginHorizontal: 16,
    marginTop: 16,
    borderRadius: 12,
    padding: 16,
    elevation: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  timelineTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1F2937',
    marginBottom: 16,
  },
  timeline: {
    gap: 16,
  },
  timelineItem: {
    flexDirection: 'row',
  },
  timelineLeft: {
    alignItems: 'center',
    marginRight: 12,
  },
  timelineIcon: {
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
  timelineLine: {
    width: 2,
    flex: 1,
    marginTop: 8,
  },
  timelineContent: {
    flex: 1,
    paddingTop: 4,
  },
  timelineHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  timelineStatus: {
    fontSize: 14,
    fontWeight: '600',
    marginRight: 8,
  },
  currentBadge: {
    backgroundColor: '#3B82F6',
    borderRadius: 4,
    paddingHorizontal: 6,
    paddingVertical: 2,
  },
  currentBadgeText: {
    fontSize: 10,
    color: '#fff',
    fontWeight: '600',
  },
  timelineDate: {
    fontSize: 12,
    color: '#6B7280',
    marginBottom: 2,
  },
  timelineLocation: {
    fontSize: 12,
    color: '#9CA3AF',
    marginBottom: 4,
  },
  timelineDescription: {
    fontSize: 12,
    color: '#9CA3AF',
    lineHeight: 16,
  },
  helpSection: {
    backgroundColor: '#fff',
    marginHorizontal: 16,
    marginTop: 16,
    marginBottom: 20,
    borderRadius: 12,
    padding: 16,
    elevation: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  helpTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1F2937',
    marginBottom: 12,
  },
  helpOptions: {
    gap: 12,
  },
  helpOption: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
  },
  helpOptionText: {
    fontSize: 14,
    color: '#6B7280',
    fontWeight: '600',
    marginLeft: 8,
  },
});