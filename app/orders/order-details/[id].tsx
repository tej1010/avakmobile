import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image, Modal } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { ArrowLeft, Download, MessageCircle, Star, RotateCcw, Circle as XCircle, Truck, Package, MapPin, Clock, CircleCheck as CheckCircle, Phone, Mail, CreditCard, Calendar, FileText, Share } from 'lucide-react-native';

export default function OrderDetails() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const [activeTab, setActiveTab] = useState('details');
  const [showHelpModal, setShowHelpModal] = useState(false);

  // Mock order data - in real app, fetch based on id
  const order = {
    id: id || 'ORD123456',
    status: 'delivered',
    statusText: 'Delivered',
    canCancel: false,
    orderDate: '2024-01-15',
    orderTime: '10:30 AM',
    deliveryDate: '2024-01-18',
    deliveryTime: '3:45 PM',
    total: 2499,
    subtotal: 2299,
    shipping: 0,
    tax: 200,
    discount: 0,
    paymentStatus: 'Paid',
    trackingId: 'TRK987654321',
    courierPartner: 'Aavak Express',
    estimatedDelivery: '2024-01-18',
    items: [
      {
        id: 'item1',
        name: 'Wireless Bluetooth Headphones',
        image: 'https://images.pexels.com/photos/3394650/pexels-photo-3394650.jpeg?auto=compress&cs=tinysrgb&w=400',
        price: 1999,
        originalPrice: 2499,
        quantity: 1,
        sku: 'WBH001',
        canReturn: true,
        canReview: true,
        coins: 100
      },
      {
        id: 'item2',
        name: 'Phone Case',
        image: 'https://images.pexels.com/photos/404280/pexels-photo-404280.jpeg?auto=compress&cs=tinysrgb&w=400',
        price: 500,
        originalPrice: 699,
        quantity: 1,
        sku: 'PC002',
        canReturn: true,
        canReview: true,
        coins: 25
      }
    ],
    timeline: [
      {
        status: 'Order Placed',
        date: '2024-01-15',
        time: '10:30 AM',
        description: 'Your order has been placed successfully',
        completed: true,
        icon: Package
      },
      {
        status: 'Order Confirmed',
        date: '2024-01-15',
        time: '11:00 AM',
        description: 'Order confirmed and being prepared',
        completed: true,
        icon: CheckCircle
      },
      {
        status: 'Shipped',
        date: '2024-01-16',
        time: '2:00 PM',
        description: 'Package shipped from warehouse',
        completed: true,
        icon: Truck
      },
      {
        status: 'Out for Delivery',
        date: '2024-01-18',
        time: '9:00 AM',
        description: 'Package is out for delivery',
        completed: true,
        icon: MapPin
      },
      {
        status: 'Delivered',
        date: '2024-01-18',
        time: '3:45 PM',
        description: 'Package delivered successfully',
        completed: true,
        icon: CheckCircle
      }
    ],
    shippingAddress: {
      name: 'John Doe',
      address: '123 Main Street, Apartment 4B',
      city: 'Mumbai',
      state: 'Maharashtra',
      pincode: '400001',
      phone: '+91 9876543210',
      landmark: 'Near Central Mall'
    },
    billingAddress: {
      name: 'John Doe',
      address: '123 Main Street, Apartment 4B',
      city: 'Mumbai',
      state: 'Maharashtra',
      pincode: '400001'
    },
    paymentMethod: 'Credit Card ending in 1234',
    invoiceNumber: 'INV-2024-001234',
    gstNumber: 'GSTIN123456789'
  };

  const renderTabContent = () => {
    switch (activeTab) {
      case 'details':
        return (
          <View style={styles.tabContent}>
            {/* Order Status Card */}
            <View style={styles.statusCard}>
              <View style={styles.statusHeader}>
                <View style={styles.statusIconContainer}>
                  <CheckCircle size={24} color="#10B981" />
                </View>
                <View style={styles.statusInfo}>
                  <Text style={styles.statusText}>{order.statusText}</Text>
                  <Text style={styles.statusSubtext}>
                    Delivered on {order.deliveryDate} at {order.deliveryTime}
                  </Text>
                </View>
              </View>
            </View>

            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Order Items</Text>
              {order.items.map((item) => (
                <View key={item.id} style={styles.productCard}>
                  <Image source={{ uri: item.image }} style={styles.productImage} />
                  <View style={styles.productInfo}>
                    <Text style={styles.productName}>{item.name}</Text>
                    <Text style={styles.productSku}>SKU: {item.sku}</Text>
                    <View style={styles.priceContainer}>
                      <Text style={styles.productPrice}>₹{item.price}</Text>
                      {item.originalPrice > item.price && (
                        <Text style={styles.originalPrice}>₹{item.originalPrice}</Text>
                      )}
                    </View>
                    <Text style={styles.productQuantity}>Qty: {item.quantity}</Text>
                    <Text style={styles.coinsEarned}>+{item.coins} coins earned</Text>
                  </View>
                  <View style={styles.productActions}>
                    {item.canReview && order.status === 'delivered' && (
                      <TouchableOpacity style={styles.actionButton}>
                        <Star size={16} color="#FFA500" />
                        <Text style={styles.actionButtonText}>Review</Text>
                      </TouchableOpacity>
                    )}
                    {item.canReturn && order.status === 'delivered' && (
                      <TouchableOpacity 
                        style={styles.actionButton}
                        onPress={() => router.push(`/orders/return-request?orderId=${order.id}&itemId=${item.id}`)}
                      >
                        <RotateCcw size={16} color="#6B7280" />
                        <Text style={styles.actionButtonText}>Return</Text>
                      </TouchableOpacity>
                    )}
                  </View>
                </View>
              ))}
            </View>

            {/* Price Breakdown */}
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Price Details</Text>
              <View style={styles.priceBreakdown}>
                <View style={styles.priceRow}>
                  <Text style={styles.priceLabel}>Subtotal ({order.items.length} items)</Text>
                  <Text style={styles.priceValue}>₹{order.subtotal}</Text>
                </View>
                <View style={styles.priceRow}>
                  <Text style={styles.priceLabel}>Shipping</Text>
                  <Text style={[styles.priceValue, styles.freeShipping]}>
                    {order.shipping === 0 ? 'FREE' : `₹${order.shipping}`}
                  </Text>
                </View>
                <View style={styles.priceRow}>
                  <Text style={styles.priceLabel}>Tax</Text>
                  <Text style={styles.priceValue}>₹{order.tax}</Text>
                </View>
                {order.discount > 0 && (
                  <View style={styles.priceRow}>
                    <Text style={styles.priceLabel}>Discount</Text>
                    <Text style={[styles.priceValue, styles.discount]}>-₹{order.discount}</Text>
                  </View>
                )}
                <View style={styles.priceDivider} />
                <View style={styles.priceRow}>
                  <Text style={styles.totalLabel}>Total Amount</Text>
                  <Text style={styles.totalValue}>₹{order.total}</Text>
                </View>
              </View>
            </View>

            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Delivery Address</Text>
              <View style={styles.addressCard}>
                <View style={styles.addressHeader}>
                  <MapPin size={20} color="#6B7280" />
                  <Text style={styles.addressType}>Shipping Address</Text>
                </View>
                <Text style={styles.addressName}>{order.shippingAddress.name}</Text>
                <Text style={styles.addressText}>{order.shippingAddress.address}</Text>
                <Text style={styles.addressText}>{order.shippingAddress.city}, {order.shippingAddress.state} - {order.shippingAddress.pincode}</Text>
                {order.shippingAddress.landmark && (
                  <Text style={styles.landmark}>Landmark: {order.shippingAddress.landmark}</Text>
                )}
                <Text style={styles.addressText}>Phone: {order.shippingAddress.phone}</Text>
              </View>
            </View>

            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Payment Method</Text>
              <View style={styles.paymentCard}>
                <View style={styles.paymentHeader}>
                  <CreditCard size={20} color="#6B7280" />
                  <Text style={styles.paymentMethod}>{order.paymentMethod}</Text>
                </View>
                <Text style={styles.paymentStatus}>Status: {order.paymentStatus}</Text>
              </View>
            </View>
          </View>
        );
      case 'tracking':
        return (
          <View style={styles.tabContent}>
            {/* Tracking Header */}
            <View style={styles.trackingHeader}>
              <View style={styles.trackingInfo}>
                <Text style={styles.trackingTitle}>Track Your Order</Text>
                <Text style={styles.trackingId}>Tracking ID: {order.trackingId}</Text>
                <Text style={styles.courierInfo}>Courier: {order.courierPartner}</Text>
              </View>
              <TouchableOpacity style={styles.refreshButton}>
                <Text style={styles.refreshText}>Refresh</Text>
              </TouchableOpacity>
            </View>

            {/* Timeline */}
            <View style={styles.timelineContainer}>
              <Text style={styles.timelineTitle}>Order Timeline</Text>
              {order.timeline.map((step, index) => {
                const IconComponent = step.icon;
                return (
                  <View key={index} style={styles.timelineItem}>
                    <View style={styles.timelineLeft}>
                      <View style={[
                        styles.timelineIcon,
                        { backgroundColor: step.completed ? '#10B981' : '#E5E7EB' }
                      ]}>
                        <IconComponent 
                          size={16} 
                          color={step.completed ? '#fff' : '#9CA3AF'} 
                        />
                      </View>
                      {index < order.timeline.length - 1 && (
                        <View style={[
                          styles.timelineLine,
                          { backgroundColor: step.completed ? '#10B981' : '#E5E7EB' }
                        ]} />
                      )}
                    </View>
                    <View style={styles.timelineContent}>
                      <Text style={[
                        styles.timelineStatus,
                        { color: step.completed ? '#1F2937' : '#9CA3AF' }
                      ]}>
                        {step.status}
                      </Text>
                      <Text style={styles.timelineDate}>{step.date} at {step.time}</Text>
                      <Text style={styles.timelineDescription}>{step.description}</Text>
                    </View>
                  </View>
                );
              })}
            </View>

            {/* Contact Support */}
            <View style={styles.supportSection}>
              <Text style={styles.supportTitle}>Need Help?</Text>
              <View style={styles.supportActions}>
                <TouchableOpacity style={styles.supportButton}>
                  <Phone size={16} color="#3B82F6" />
                  <Text style={styles.supportButtonText}>Call Support</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.supportButton}>
                  <MessageCircle size={16} color="#3B82F6" />
                  <Text style={styles.supportButtonText}>Chat</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        );
      case 'invoice':
        return (
          <View style={styles.tabContent}>
            {/* Invoice Header */}
            <View style={styles.invoiceHeader}>
              <View style={styles.invoiceHeaderLeft}>
                <Text style={styles.invoiceTitle}>TAX INVOICE</Text>
                <Text style={styles.invoiceNumber}>Invoice: {order.invoiceNumber}</Text>
                <Text style={styles.invoiceDate}>Date: {order.orderDate}</Text>
              </View>
              <TouchableOpacity style={styles.shareInvoiceButton}>
                <Share size={16} color="#3B82F6" />
                <Text style={styles.shareInvoiceText}>Share</Text>
              </TouchableOpacity>
            </View>

            {/* Company Details */}
            <View style={styles.invoiceSection}>
              <Text style={styles.invoiceSectionTitle}>From:</Text>
              <View style={styles.companyDetails}>
                <Text style={styles.companyName}>Aavak Technologies Pvt Ltd</Text>
                <Text style={styles.companyAddress}>123 Business Park, Tech City</Text>
                <Text style={styles.companyAddress}>Bangalore, Karnataka - 560001</Text>
                <Text style={styles.gstNumber}>GSTIN: {order.gstNumber}</Text>
              </View>
            </View>

            {/* Billing Address */}
            <View style={styles.invoiceSection}>
              <Text style={styles.invoiceSectionTitle}>Bill To:</Text>
              <View style={styles.billingDetails}>
                <Text style={styles.billingName}>{order.billingAddress.name}</Text>
                <Text style={styles.billingAddress}>{order.billingAddress.address}</Text>
                <Text style={styles.billingAddress}>
                  {order.billingAddress.city}, {order.billingAddress.state} - {order.billingAddress.pincode}
                </Text>
              </View>
            </View>

            {/* Invoice Items */}
            <View style={styles.invoiceSection}>
              <Text style={styles.invoiceSectionTitle}>Items:</Text>
              <View style={styles.invoiceTable}>
                <View style={styles.invoiceTableHeader}>
                  <Text style={[styles.invoiceTableHeaderText, { flex: 2 }]}>Item</Text>
                  <Text style={styles.invoiceTableHeaderText}>Qty</Text>
                  <Text style={styles.invoiceTableHeaderText}>Price</Text>
                  <Text style={styles.invoiceTableHeaderText}>Total</Text>
                </View>
                {order.items.map((item) => (
                  <View key={item.id} style={styles.invoiceTableRow}>
                    <View style={[styles.invoiceItemInfo, { flex: 2 }]}>
                      <Text style={styles.invoiceItemName}>{item.name}</Text>
                      <Text style={styles.invoiceItemSku}>SKU: {item.sku}</Text>
                    </View>
                    <Text style={styles.invoiceTableText}>{item.quantity}</Text>
                    <Text style={styles.invoiceTableText}>₹{item.price}</Text>
                    <Text style={styles.invoiceTableText}>₹{item.price * item.quantity}</Text>
                  </View>
                ))}
              </View>
            </View>

            {/* Invoice Total */}
            <View style={styles.invoiceSection}>
              <View style={styles.invoiceTotalSection}>
                <View style={styles.invoiceTotalRow}>
                  <Text style={styles.invoiceTotalLabel}>Subtotal:</Text>
                  <Text style={styles.invoiceTotalValue}>₹{order.subtotal}</Text>
                </View>
                <View style={styles.invoiceTotalRow}>
                  <Text style={styles.invoiceTotalLabel}>Shipping:</Text>
                  <Text style={styles.invoiceTotalValue}>
                    {order.shipping === 0 ? 'FREE' : `₹${order.shipping}`}
                  </Text>
                </View>
                <View style={styles.invoiceTotalRow}>
                  <Text style={styles.invoiceTotalLabel}>Tax (GST):</Text>
                  <Text style={styles.invoiceTotalValue}>₹{order.tax}</Text>
                </View>
                {order.discount > 0 && (
                  <View style={styles.invoiceTotalRow}>
                    <Text style={styles.invoiceTotalLabel}>Discount:</Text>
                    <Text style={[styles.invoiceTotalValue, styles.discountValue]}>-₹{order.discount}</Text>
                  </View>
                )}
                <View style={styles.invoiceTotalDivider} />
                <View style={styles.invoiceTotalRow}>
                  <Text style={styles.invoiceGrandTotalLabel}>Grand Total:</Text>
                  <Text style={styles.invoiceGrandTotalValue}>₹{order.total}</Text>
                </View>
              </View>
            </View>

            {/* Payment Info */}
            <View style={styles.invoiceSection}>
              <Text style={styles.invoiceSectionTitle}>Payment Information:</Text>
              <View style={styles.paymentInfo}>
                <Text style={styles.paymentInfoText}>Payment Method: {order.paymentMethod}</Text>
                <Text style={styles.paymentInfoText}>Payment Status: {order.paymentStatus}</Text>
                <Text style={styles.paymentInfoText}>Transaction Date: {order.orderDate}</Text>
              </View>
            </View>

            {/* Footer */}
            <View style={styles.invoiceFooter}>
              <Text style={styles.invoiceFooterText}>
                Thank you for shopping with Aavak!
              </Text>
              <Text style={styles.invoiceFooterSubtext}>
                For any queries, contact us at support@aavak.com
              </Text>
            </View>
          </View>
        );
      default:
        return null;
    }
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <ArrowLeft size={24} color="#000" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Order Details</Text>
        <TouchableOpacity onPress={() => setShowHelpModal(true)} style={styles.helpButton}>
          <MessageCircle size={24} color="#000" />
        </TouchableOpacity>
      </View>

      {/* Order Summary */}
      <View style={styles.orderSummary}>
        <Text style={styles.orderId}>Order #{order.id}</Text>
        <View style={styles.orderSummaryRight}>
          <Text style={styles.orderStatus}>{order.statusText}</Text>
          <Text style={styles.orderDate}>{order.orderDate}</Text>
        </View>
      </View>

      {/* Tabs */}
      <View style={styles.tabContainer}>
        {['details', 'tracking', 'invoice'].map((tab) => (
          <TouchableOpacity
            key={tab}
            style={[styles.tab, activeTab === tab && styles.activeTab]}
            onPress={() => setActiveTab(tab)}
          >
            <Text style={[styles.tabText, activeTab === tab && styles.activeTabText]}>
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Tab Content */}
      <ScrollView style={styles.content}>
        {renderTabContent()}
      </ScrollView>

      {/* Action Buttons */}
      <View style={styles.actionBar}>
        {(order.status === 'processing' || order.status === 'shipped') && order.canCancel && (
          <TouchableOpacity 
            style={[styles.actionBarButton, styles.cancelButton]}
            onPress={() => router.push(`/orders/cancel-order?orderId=${order.id}`)}
          >
            <XCircle size={16} color="#FFF" />
            <Text style={styles.cancelButtonText}>Cancel Order</Text>
          </TouchableOpacity>
        )}
        
        {order.status === 'shipped' && (
          <TouchableOpacity 
            style={[styles.actionBarButton, styles.trackButton]}
            onPress={() => router.push(`/orders/track-order?orderId=${order.id}`)}
          >
            <Truck size={16} color="#FFF" />
            <Text style={styles.trackButtonText}>Track Order</Text>
          </TouchableOpacity>
        )}

        <TouchableOpacity style={[styles.actionBarButton, styles.downloadButton]}>
          <Download size={16} color="#FFF" />
          <Text style={styles.downloadButtonText}>Download Invoice</Text>
        </TouchableOpacity>
      </View>

      {/* Help Modal */}
      <Modal visible={showHelpModal} transparent animationType="slide">
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Need Help?</Text>
            <Text style={styles.modalText}>Contact our customer support for assistance with your order.</Text>
            <TouchableOpacity 
              style={styles.modalButton}
              onPress={() => setShowHelpModal(false)}
            >
              <Text style={styles.modalButtonText}>Close</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9FAFB',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#FFF',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  backButton: {
    padding: 8,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#111827',
  },
  helpButton: {
    padding: 8,
  },
  orderSummary: {
    backgroundColor: '#FFF',
    padding: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  orderId: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
  },
  orderSummaryRight: {
    alignItems: 'flex-end',
  },
  orderStatus: {
    fontSize: 14,
    color: '#059669',
    fontWeight: '600',
  },
  orderDate: {
    fontSize: 12,
    color: '#6B7280',
    marginTop: 2,
  },
  tabContainer: {
    flexDirection: 'row',
    backgroundColor: '#FFF',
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
    borderBottomColor: '#3B82F6',
  },
  tabText: {
    fontSize: 14,
    color: '#6B7280',
  },
  activeTabText: {
    color: '#3B82F6',
    fontWeight: '600',
  },
  content: {
    flex: 1,
  },
  tabContent: {
    padding: 16,
  },
  statusCard: {
    backgroundColor: '#F0F9FF',
    borderRadius: 12,
    padding: 16,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#BAE6FD',
  },
  statusHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  statusIconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#DCFCE7',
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
    color: '#0C4A6E',
    marginBottom: 4,
  },
  statusSubtext: {
    fontSize: 14,
    color: '#0369A1',
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 12,
  },
  productCard: {
    flexDirection: 'row',
    backgroundColor: '#FFF',
    padding: 16,
    borderRadius: 8,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  productImage: {
    width: 60,
    height: 60,
    borderRadius: 8,
  },
  productInfo: {
    flex: 1,
    marginLeft: 12,
  },
  productName: {
    fontSize: 14,
    fontWeight: '500',
    color: '#111827',
    marginBottom: 4,
  },
  productSku: {
    fontSize: 12,
    color: '#6B7280',
    marginBottom: 4,
  },
  priceContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  productPrice: {
    fontSize: 14,
    fontWeight: '600',
    color: '#111827',
    marginRight: 8,
  },
  originalPrice: {
    fontSize: 12,
    color: '#9CA3AF',
    textDecorationLine: 'line-through',
  },
  productQuantity: {
    fontSize: 12,
    color: '#6B7280',
    marginBottom: 4,
  },
  coinsEarned: {
    fontSize: 12,
    color: '#EA580C',
    fontWeight: '600',
  },
  productActions: {
    alignItems: 'flex-end',
    gap: 8,
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 6,
    backgroundColor: '#F3F4F6',
    borderRadius: 6,
    gap: 4,
  },
  actionButtonText: {
    fontSize: 12,
    color: '#374151',
  },
  priceBreakdown: {
    backgroundColor: '#FFF',
    borderRadius: 8,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  priceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
  },
  priceLabel: {
    fontSize: 14,
    color: '#6B7280',
  },
  priceValue: {
    fontSize: 14,
    color: '#111827',
    fontWeight: '500',
  },
  freeShipping: {
    color: '#059669',
    fontWeight: '600',
  },
  discount: {
    color: '#DC2626',
  },
  priceDivider: {
    height: 1,
    backgroundColor: '#E5E7EB',
    marginVertical: 8,
  },
  totalLabel: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#111827',
  },
  totalValue: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#111827',
  },
  addressCard: {
    backgroundColor: '#FFF',
    padding: 16,
    borderRadius: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  addressHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  addressType: {
    fontSize: 14,
    fontWeight: '600',
    color: '#374151',
    marginLeft: 8,
  },
  addressName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#111827',
  },
  addressText: {
    fontSize: 14,
    color: '#6B7280',
    marginTop: 4,
  },
  landmark: {
    fontSize: 14,
    color: '#6B7280',
    fontStyle: 'italic',
    marginTop: 4,
  },
  paymentCard: {
    backgroundColor: '#FFF',
    padding: 16,
    borderRadius: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  paymentHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  paymentMethod: {
    fontSize: 14,
    fontWeight: '600',
    color: '#111827',
    marginLeft: 8,
  },
  paymentStatus: {
    fontSize: 12,
    color: '#059669',
    fontWeight: '600',
  },
  trackingHeader: {
    backgroundColor: '#FFF',
    borderRadius: 12,
    padding: 16,
    marginBottom: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  trackingInfo: {
    flex: 1,
  },
  trackingTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#111827',
    marginBottom: 4,
  },
  trackingId: {
    fontSize: 14,
    color: '#6B7280',
    marginBottom: 2,
  },
  courierInfo: {
    fontSize: 14,
    color: '#6B7280',
  },
  refreshButton: {
    backgroundColor: '#3B82F6',
    borderRadius: 6,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  refreshText: {
    fontSize: 12,
    color: '#FFF',
    fontWeight: '600',
  },
  timelineContainer: {
    backgroundColor: '#FFF',
    borderRadius: 12,
    padding: 16,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  timelineTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#111827',
    marginBottom: 16,
  },
  timelineItem: {
    flexDirection: 'row',
    marginBottom: 16,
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
    height: 24,
    marginTop: 4,
  },
  timelineContent: {
    flex: 1,
    paddingTop: 4,
  },
  timelineStatus: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 2,
  },
  timelineDate: {
    fontSize: 12,
    color: '#6B7280',
    marginBottom: 2,
  },
  timelineDescription: {
    fontSize: 12,
    color: '#9CA3AF',
  },
  supportSection: {
    backgroundColor: '#FFF',
    borderRadius: 12,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  supportTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#111827',
    marginBottom: 12,
  },
  supportActions: {
    flexDirection: 'row',
    gap: 12,
  },
  supportButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#EFF6FF',
    borderRadius: 8,
    paddingVertical: 12,
    gap: 8,
  },
  supportButtonText: {
    fontSize: 14,
    color: '#3B82F6',
    fontWeight: '600',
  },
  invoiceHeader: {
    backgroundColor: '#FFF',
    borderRadius: 12,
    padding: 16,
    marginBottom: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  invoiceHeaderLeft: {
    flex: 1,
  },
  invoiceTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#111827',
    marginBottom: 8,
  },
  invoiceNumber: {
    fontSize: 14,
    color: '#6B7280',
    marginBottom: 4,
  },
  invoiceDate: {
    fontSize: 14,
    color: '#6B7280',
  },
  shareInvoiceButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#EFF6FF',
    borderRadius: 6,
    paddingHorizontal: 12,
    paddingVertical: 6,
    gap: 4,
  },
  shareInvoiceText: {
    fontSize: 12,
    color: '#3B82F6',
    fontWeight: '600',
  },
  invoiceSection: {
    backgroundColor: '#FFF',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  invoiceSectionTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#374151',
    marginBottom: 8,
  },
  companyDetails: {
    paddingLeft: 8,
  },
  companyName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#111827',
    marginBottom: 4,
  },
  companyAddress: {
    fontSize: 14,
    color: '#6B7280',
    marginBottom: 2,
  },
  gstNumber: {
    fontSize: 14,
    color: '#6B7280',
    marginTop: 4,
  },
  billingDetails: {
    paddingLeft: 8,
  },
  billingName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#111827',
    marginBottom: 4,
  },
  billingAddress: {
    fontSize: 14,
    color: '#6B7280',
    marginBottom: 2,
  },
  invoiceTable: {
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 8,
    overflow: 'hidden',
  },
  invoiceTableHeader: {
    flexDirection: 'row',
    backgroundColor: '#F9FAFB',
    paddingVertical: 12,
    paddingHorizontal: 8,
  },
  invoiceTableHeaderText: {
    flex: 1,
    fontSize: 12,
    fontWeight: 'bold',
    color: '#374151',
    textAlign: 'center',
  },
  invoiceTableRow: {
    flexDirection: 'row',
    paddingVertical: 12,
    paddingHorizontal: 8,
    borderTopWidth: 1,
    borderTopColor: '#E5E7EB',
  },
  invoiceItemInfo: {
    paddingRight: 8,
  },
  invoiceItemName: {
    fontSize: 12,
    fontWeight: '500',
    color: '#111827',
    marginBottom: 2,
  },
  invoiceItemSku: {
    fontSize: 10,
    color: '#6B7280',
  },
  invoiceTableText: {
    flex: 1,
    fontSize: 12,
    color: '#111827',
    textAlign: 'center',
  },
  invoiceTotalSection: {
    backgroundColor: '#F9FAFB',
    borderRadius: 8,
    padding: 16,
  },
  invoiceTotalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 4,
  },
  invoiceTotalLabel: {
    fontSize: 14,
    color: '#6B7280',
  },
  invoiceTotalValue: {
    fontSize: 14,
    color: '#111827',
    fontWeight: '500',
  },
  discountValue: {
    color: '#DC2626',
  },
  invoiceTotalDivider: {
    height: 1,
    backgroundColor: '#E5E7EB',
    marginVertical: 8,
  },
  invoiceGrandTotalLabel: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#111827',
  },
  invoiceGrandTotalValue: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#111827',
  },
  paymentInfo: {
    paddingLeft: 8,
  },
  paymentInfoText: {
    fontSize: 14,
    color: '#6B7280',
    marginBottom: 4,
  },
  invoiceFooter: {
    backgroundColor: '#F0F9FF',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    marginTop: 8,
  },
  invoiceFooterText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#0C4A6E',
    marginBottom: 4,
  },
  invoiceFooterSubtext: {
    fontSize: 12,
    color: '#0369A1',
    textAlign: 'center',
  },
  actionBar: {
    flexDirection: 'row',
    padding: 16,
    backgroundColor: '#FFF',
    borderTopWidth: 1,
    borderTopColor: '#E5E7EB',
    gap: 12,
  },
  actionBarButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    borderRadius: 8,
    gap: 8,
  },
  cancelButton: {
    backgroundColor: '#EF4444',
  },
  cancelButtonText: {
    color: '#FFF',
    fontWeight: '600',
  },
  trackButton: {
    backgroundColor: '#3B82F6',
  },
  trackButtonText: {
    color: '#FFF',
    fontWeight: '600',
  },
  downloadButton: {
    backgroundColor: '#059669',
  },
  downloadButtonText: {
    color: '#FFF',
    fontWeight: '600',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    backgroundColor: '#FFF',
    padding: 24,
    borderRadius: 12,
    margin: 20,
    alignItems: 'center',
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 12,
  },
  modalText: {
    fontSize: 14,
    color: '#6B7280',
    textAlign: 'center',
    marginBottom: 20,
  },
  modalButton: {
    backgroundColor: '#3B82F6',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 8,
  },
  modalButtonText: {
    color: '#FFF',
    fontWeight: '600',
  },
});