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
import { ArrowLeft, Package, Truck, CircleCheck as CheckCircle, Circle as XCircle, Clock, Star, MessageCircle, RotateCcw, Download } from 'lucide-react-native';
import { router } from 'expo-router';

const orders = [
  {
    id: 'ORD001',
    date: '2024-01-15',
    status: 'delivered',
    statusText: 'Delivered',
    total: 2999,
    items: [
      {
        id: '1',
        name: 'Premium Wireless Headphones',
        brand: 'AudioTech',
        price: 2999,
        quantity: 1,
        image: 'https://images.pexels.com/photos/3394650/pexels-photo-3394650.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&fit=crop',
      }
    ],
    deliveryDate: '2024-01-18',
    trackingId: 'TRK123456789',
    canReturn: true,
    canReview: true,
    returnDeadline: '2024-01-25',
  },
  {
    id: 'ORD002',
    date: '2024-01-20',
    status: 'shipped',
    statusText: 'Shipped',
    total: 1598,
    items: [
      {
        id: '2',
        name: 'Cotton Casual T-Shirt',
        brand: 'StyleCo',
        price: 599,
        quantity: 1,
        image: 'https://images.pexels.com/photos/8532616/pexels-photo-8532616.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&fit=crop',
      },
      {
        id: '3',
        name: 'Denim Jeans',
        brand: 'StyleCo',
        price: 999,
        quantity: 1,
        image: 'https://images.pexels.com/photos/1598505/pexels-photo-1598505.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&fit=crop',
      }
    ],
    expectedDelivery: '2024-01-23',
    trackingId: 'TRK987654321',
    canCancel: true,
  },
  {
    id: 'ORD003',
    date: '2024-01-22',
    status: 'processing',
    statusText: 'Processing',
    total: 12999,
    items: [
      {
        id: '4',
        name: 'Smart Fitness Watch',
        brand: 'FitTech',
        price: 12999,
        quantity: 1,
        image: 'https://images.pexels.com/photos/393047/pexels-photo-393047.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&fit=crop',
      }
    ],
    expectedDelivery: '2024-01-25',
    canCancel: true,
  },
  {
    id: 'ORD004',
    date: '2024-01-10',
    status: 'cancelled',
    statusText: 'Cancelled',
    total: 3499,
    items: [
      {
        id: '5',
        name: 'Running Sports Shoes',
        brand: 'SportMax',
        price: 3499,
        quantity: 1,
        image: 'https://images.pexels.com/photos/2529148/pexels-photo-2529148.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&fit=crop',
      }
    ],
    cancelledDate: '2024-01-11',
    refundStatus: 'completed',
  },
];

const orderTabs = [
  { id: 'all', label: 'All Orders' },
  { id: 'processing', label: 'Processing' },
  { id: 'shipped', label: 'Shipped' },
  { id: 'delivered', label: 'Delivered' },
  { id: 'cancelled', label: 'Cancelled' },
];

export default function OrdersScreen() {
  const [activeTab, setActiveTab] = useState('all');

  const filteredOrders = activeTab === 'all' 
    ? orders 
    : orders.filter(order => order.status === activeTab);

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'processing':
        return <Clock size={16} color="#F59E0B" />;
      case 'shipped':
        return <Truck size={16} color="#3B82F6" />;
      case 'delivered':
        return <CheckCircle size={16} color="#10B981" />;
      case 'cancelled':
        return <XCircle size={16} color="#EF4444" />;
      default:
        return <Package size={16} color="#6B7280" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'processing':
        return '#F59E0B';
      case 'shipped':
        return '#3B82F6';
      case 'delivered':
        return '#10B981';
      case 'cancelled':
        return '#EF4444';
      default:
        return '#6B7280';
    }
  };

  const renderOrderItem = ({ item }: { item: any }) => (
    <TouchableOpacity 
      style={styles.orderCard}
      onPress={() => router.push(`/orders/order-details/${item.id}`)}
    >
      <View style={styles.orderHeader}>
        <View style={styles.orderInfo}>
          <Text style={styles.orderId}>Order #{item.id}</Text>
          <Text style={styles.orderDate}>Placed on {new Date(item.date).toLocaleDateString()}</Text>
        </View>
        <View style={[styles.statusBadge, { backgroundColor: `${getStatusColor(item.status)}20` }]}>
          {getStatusIcon(item.status)}
          <Text style={[styles.statusText, { color: getStatusColor(item.status) }]}>
            {item.statusText}
          </Text>
        </View>
      </View>

      <View style={styles.orderItems}>
        {item.items.map((product: any, index: number) => (
          <View key={product.id} style={styles.orderItem}>
            <Image source={{ uri: product.image }} style={styles.productImage} />
            <View style={styles.productInfo}>
              <Text style={styles.productBrand}>{product.brand}</Text>
              <Text style={styles.productName} numberOfLines={2}>{product.name}</Text>
              <Text style={styles.productPrice}>₹{product.price} × {product.quantity}</Text>
            </View>
          </View>
        ))}
      </View>

      <View style={styles.orderFooter}>
        <View style={styles.orderTotal}>
          <Text style={styles.totalLabel}>Total: </Text>
          <Text style={styles.totalAmount}>₹{item.total}</Text>
        </View>

        <View style={styles.orderActions}>
          {item.status === 'delivered' && item.canReview && (
            <TouchableOpacity style={styles.actionButton}>
              <Star size={14} color="#FFD700" />
              <Text style={styles.actionButtonText}>Review</Text>
            </TouchableOpacity>
          )}
          
          {item.status === 'delivered' && item.canReturn && (
            <TouchableOpacity style={styles.actionButton}>
              <RotateCcw size={14} color="#6B7280" />
              <Text 
                style={styles.actionButtonText}
                onPress={() => router.push(`/orders/return-request?orderId=${item.id}`)}
              >Return</Text>
            </TouchableOpacity>
          )}
          
          {(item.status === 'processing' || item.status === 'shipped') && item.canCancel && (
            <TouchableOpacity style={styles.actionButton}>
              <XCircle size={14} color="#EF4444" />
              <Text 
                style={[styles.actionButtonText, { color: '#EF4444' }]}
                onPress={() => router.push(`/orders/cancel-order?orderId=${item.id}`)}
              >Cancel</Text>
            </TouchableOpacity>
          )}
          
          {item.status === 'shipped' && (
            <TouchableOpacity style={styles.actionButton}>
              <Truck size={14} color="#3B82F6" />
              <Text 
                style={[styles.actionButtonText, { color: '#3B82F6' }]}
                onPress={() => router.push(`/orders/track-order?orderId=${item.id}`)}
              >Track</Text>
            </TouchableOpacity>
          )}
          
          <TouchableOpacity style={styles.actionButton}>
            <MessageCircle size={14} color="#6B7280" />
            <Text style={styles.actionButtonText}>Help</Text>
          </TouchableOpacity>
        </View>
      </View>

      {item.status === 'delivered' && item.deliveryDate && (
        <View style={styles.deliveryInfo}>
          <Text style={styles.deliveryText}>
            Delivered on {new Date(item.deliveryDate).toLocaleDateString()}
          </Text>
          {item.canReturn && (
            <Text style={styles.returnInfo}>
              Return by {new Date(item.returnDeadline).toLocaleDateString()}
            </Text>
          )}
        </View>
      )}

      {item.status === 'shipped' && item.expectedDelivery && (
        <View style={styles.deliveryInfo}>
          <Text style={styles.deliveryText}>
            Expected delivery: {new Date(item.expectedDelivery).toLocaleDateString()}
          </Text>
        </View>
      )}

      {item.status === 'cancelled' && (
        <View style={styles.cancelInfo}>
          <Text style={styles.cancelText}>
            Cancelled on {new Date(item.cancelledDate).toLocaleDateString()}
          </Text>
          {item.refundStatus === 'completed' && (
            <Text style={styles.refundText}>Refund completed</Text>
          )}
        </View>
      )}
    </TouchableOpacity>
  );

  if (filteredOrders.length === 0) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
            <ArrowLeft size={24} color="#1F2937" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>My Orders</Text>
        </View>

        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.tabsContainer}>
          {orderTabs.map((tab) => (
            <TouchableOpacity
              key={tab.id}
              style={[styles.tab, activeTab === tab.id && styles.activeTab]}
              onPress={() => setActiveTab(tab.id)}
            >
              <Text style={[styles.tabText, activeTab === tab.id && styles.activeTabText]}>
                {tab.label}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
        
        <View style={styles.emptyOrders}>
          <Package size={64} color="#E5E7EB" />
          <Text style={styles.emptyOrdersTitle}>No orders found</Text>
          <Text style={styles.emptyOrdersSubtitle}>
            {activeTab === 'all' 
              ? "You haven't placed any orders yet" 
              : `No ${activeTab} orders found`}
          </Text>
          <TouchableOpacity 
            style={styles.continueShoppingButton}
            onPress={() => router.push('/(tabs)/')}
          >
            <Text style={styles.continueShoppingText}>Start Shopping</Text>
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
        <Text style={styles.headerTitle}>My Orders</Text>
        <TouchableOpacity style={styles.downloadButton}>
          <Download size={20} color="#6B7280" />
        </TouchableOpacity>
      </View>

      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.tabsContainer}>
        {orderTabs.map((tab) => (
          <TouchableOpacity
            key={tab.id}
            style={[styles.tab, activeTab === tab.id && styles.activeTab]}
            onPress={() => setActiveTab(tab.id)}
          >
            <Text style={[styles.tabText, activeTab === tab.id && styles.activeTabText]}>
              {tab.label}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <FlatList
        data={filteredOrders}
        renderItem={renderOrderItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.ordersList}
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
  downloadButton: {
    padding: 4,
  },
  tabsContainer: {
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  tab: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    marginHorizontal: 4,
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
  ordersList: {
    padding: 16,
  },
  orderCard: {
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
  orderHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  orderInfo: {
    flex: 1,
  },
  orderId: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1F2937',
    marginBottom: 2,
  },
  orderDate: {
    fontSize: 14,
    color: '#6B7280',
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  statusText: {
    fontSize: 12,
    fontWeight: '600',
    marginLeft: 4,
  },
  orderItems: {
    padding: 16,
  },
  orderItem: {
    flexDirection: 'row',
    marginBottom: 12,
  },
  productImage: {
    width: 60,
    height: 60,
    borderRadius: 8,
    marginRight: 12,
  },
  productInfo: {
    flex: 1,
    justifyContent: 'center',
  },
  productBrand: {
    fontSize: 12,
    color: '#6B7280',
    marginBottom: 2,
  },
  productName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1F2937',
    marginBottom: 4,
  },
  productPrice: {
    fontSize: 14,
    color: '#374151',
    fontWeight: '600',
  },
  orderFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    borderTopWidth: 1,
    borderTopColor: '#F3F4F6',
  },
  orderTotal: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  totalLabel: {
    fontSize: 14,
    color: '#6B7280',
  },
  totalAmount: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1F2937',
  },
  orderActions: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 4,
    marginLeft: 12,
  },
  actionButtonText: {
    fontSize: 12,
    color: '#6B7280',
    fontWeight: '600',
    marginLeft: 4,
  },
  deliveryInfo: {
    backgroundColor: '#F0F9FF',
    padding: 12,
    borderTopWidth: 1,
    borderTopColor: '#E0F2FE',
  },
  deliveryText: {
    fontSize: 14,
    color: '#0369A1',
    fontWeight: '600',
  },
  returnInfo: {
    fontSize: 12,
    color: '#0284C7',
    marginTop: 2,
  },
  cancelInfo: {
    backgroundColor: '#FEF2F2',
    padding: 12,
    borderTopWidth: 1,
    borderTopColor: '#FECACA',
  },
  cancelText: {
    fontSize: 14,
    color: '#DC2626',
    fontWeight: '600',
  },
  refundText: {
    fontSize: 12,
    color: '#10B981',
    marginTop: 2,
    fontWeight: '600',
  },
  emptyOrders: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 32,
  },
  emptyOrdersTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#374151',
    marginTop: 16,
    marginBottom: 8,
  },
  emptyOrdersSubtitle: {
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