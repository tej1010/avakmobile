import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  SafeAreaView,
  TextInput,
  Alert,
} from 'react-native';
import { ArrowLeft, Package, TriangleAlert as AlertTriangle, CircleCheck as CheckCircle, CreditCard, Clock } from 'lucide-react-native';
import { router, useLocalSearchParams } from 'expo-router';

const cancellationReasons = [
  { id: '1', reason: 'Changed my mind', description: 'No longer need this product' },
  { id: '2', reason: 'Found better price elsewhere', description: 'Found the same product at a better price' },
  { id: '3', reason: 'Ordered by mistake', description: 'Accidentally placed this order' },
  { id: '4', reason: 'Delivery taking too long', description: 'Expected delivery time is too long' },
  { id: '5', reason: 'Payment issues', description: 'Having issues with payment method' },
  { id: '6', reason: 'Product no longer needed', description: 'Circumstances changed, no longer need it' },
  { id: '7', reason: 'Other', description: 'Please specify in comments' },
];

export default function CancelOrderScreen() {
  const { orderId } = useLocalSearchParams();
  const [selectedReason, setSelectedReason] = useState<string | null>(null);
  const [comments, setComments] = useState('');

  const orderData = {
    id: 'ORD002',
    date: '2024-01-20',
    status: 'processing',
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
    paymentMethod: 'Credit Card',
    canCancel: true,
    refundAmount: 1598,
  };

  const handleCancelOrder = () => {
    if (!selectedReason) {
      Alert.alert('Error', 'Please select a reason for cancellation');
      return;
    }

    Alert.alert(
      'Confirm Cancellation',
      `Are you sure you want to cancel this order? You will receive a refund of ₹${orderData.refundAmount} within 5-7 business days.`,
      [
        { text: 'No, Keep Order', style: 'cancel' },
        {
          text: 'Yes, Cancel Order',
          style: 'destructive',
          onPress: () => {
            Alert.alert(
              'Order Cancelled',
              'Your order has been cancelled successfully. Refund will be processed within 5-7 business days.',
              [
                {
                  text: 'OK',
                  onPress: () => router.back(),
                },
              ]
            );
          },
        },
      ]
    );
  };

  const selectedReasonData = cancellationReasons.find(r => r.id === selectedReason);

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <ArrowLeft size={24} color="#1F2937" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Cancel Order #{orderId}</Text>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Order Info */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Order Details</Text>
          <View style={styles.orderCard}>
            <View style={styles.orderHeader}>
              <Package size={20} color="#6B7280" />
              <View style={styles.orderInfo}>
                <Text style={styles.orderId}>Order #{orderData.id}</Text>
                <Text style={styles.orderDate}>Placed on {new Date(orderData.date).toLocaleDateString()}</Text>
              </View>
              <View style={styles.statusBadge}>
                <Clock size={12} color="#F59E0B" />
                <Text style={styles.statusText}>Processing</Text>
              </View>
            </View>
            
            <View style={styles.orderItems}>
              {orderData.items.map((item) => (
                <View key={item.id} style={styles.orderItem}>
                  <Image source={{ uri: item.image }} style={styles.itemImage} />
                  <View style={styles.itemInfo}>
                    <Text style={styles.itemBrand}>{item.brand}</Text>
                    <Text style={styles.itemName}>{item.name}</Text>
                    <Text style={styles.itemPrice}>₹{item.price} × {item.quantity}</Text>
                  </View>
                </View>
              ))}
            </View>
            
            <View style={styles.orderTotal}>
              <Text style={styles.totalLabel}>Total Amount: </Text>
              <Text style={styles.totalAmount}>₹{orderData.total}</Text>
            </View>
          </View>
        </View>

        {/* Cancellation Warning */}
        <View style={styles.warningSection}>
          <View style={styles.warningHeader}>
            <AlertTriangle size={20} color="#F59E0B" />
            <Text style={styles.warningTitle}>Important Information</Text>
          </View>
          <View style={styles.warningContent}>
            <Text style={styles.warningText}>• Order cancellation is only available for orders that haven't been shipped</Text>
            <Text style={styles.warningText}>• Refund will be processed to your original payment method</Text>
            <Text style={styles.warningText}>• It may take 5-7 business days for the refund to reflect</Text>
            <Text style={styles.warningText}>• Aavak Coins used in this order will be credited back</Text>
          </View>
        </View>

        {/* Cancellation Reason */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Reason for Cancellation *</Text>
          <Text style={styles.sectionSubtitle}>Please help us understand why you want to cancel this order</Text>
          
          {cancellationReasons.map((reason) => (
            <TouchableOpacity
              key={reason.id}
              style={[
                styles.reasonOption,
                selectedReason === reason.id && styles.selectedReasonOption
              ]}
              onPress={() => setSelectedReason(reason.id)}
            >
              <View style={[
                styles.radioButton,
                selectedReason === reason.id && styles.selectedRadioButton
              ]}>
                {selectedReason === reason.id && (
                  <CheckCircle size={16} color="#fff" />
                )}
              </View>
              <View style={styles.reasonContent}>
                <Text style={styles.reasonTitle}>{reason.reason}</Text>
                <Text style={styles.reasonDescription}>{reason.description}</Text>
              </View>
            </TouchableOpacity>
          ))}
        </View>

        {/* Additional Comments */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Additional Comments (Optional)</Text>
          <Text style={styles.sectionSubtitle}>
            Please provide any additional feedback about your cancellation
          </Text>
          
          <TextInput
            style={styles.commentsInput}
            placeholder="Your feedback helps us improve..."
            multiline
            numberOfLines={4}
            value={comments}
            onChangeText={setComments}
            textAlignVertical="top"
          />
        </View>

        {/* Refund Information */}
        {selectedReasonData && (
          <View style={styles.refundSection}>
            <View style={styles.refundHeader}>
              <CreditCard size={20} color="#10B981" />
              <Text style={styles.refundTitle}>Refund Information</Text>
            </View>
            
            <View style={styles.refundBreakdown}>
              <View style={styles.refundRow}>
                <Text style={styles.refundLabel}>Order Amount</Text>
                <Text style={styles.refundValue}>₹{orderData.total}</Text>
              </View>
              <View style={styles.refundRow}>
                <Text style={styles.refundLabel}>Cancellation Fee</Text>
                <Text style={styles.refundValue}>₹0</Text>
              </View>
              <View style={styles.refundDivider} />
              <View style={styles.refundRow}>
                <Text style={styles.refundTotalLabel}>Refund Amount</Text>
                <Text style={styles.refundTotalValue}>₹{orderData.refundAmount}</Text>
              </View>
            </View>
            
            <View style={styles.refundDetails}>
              <Text style={styles.refundMethod}>Refund Method: {orderData.paymentMethod}</Text>
              <Text style={styles.refundTime}>Processing Time: 5-7 business days</Text>
            </View>
          </View>
        )}
      </ScrollView>

      {/* Cancel Button */}
      <View style={styles.submitContainer}>
        <TouchableOpacity 
          style={[
            styles.cancelButton,
            !selectedReason && styles.disabledCancelButton
          ]}
          onPress={handleCancelOrder}
          disabled={!selectedReason}
        >
          <Text style={[
            styles.cancelButtonText,
            !selectedReason && styles.disabledCancelButtonText
          ]}>
            Cancel Order
          </Text>
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={styles.keepOrderButton}
          onPress={() => router.back()}
        >
          <Text style={styles.keepOrderButtonText}>Keep Order</Text>
        </TouchableOpacity>
      </View>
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
  content: {
    flex: 1,
  },
  section: {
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
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1F2937',
    marginBottom: 4,
  },
  sectionSubtitle: {
    fontSize: 14,
    color: '#6B7280',
    marginBottom: 16,
  },
  orderCard: {
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 8,
    padding: 12,
  },
  orderHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  orderInfo: {
    flex: 1,
    marginLeft: 8,
  },
  orderId: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#1F2937',
  },
  orderDate: {
    fontSize: 12,
    color: '#6B7280',
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFBEB',
    borderRadius: 12,
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  statusText: {
    fontSize: 12,
    color: '#F59E0B',
    fontWeight: '600',
    marginLeft: 4,
  },
  orderItems: {
    gap: 8,
    marginBottom: 12,
  },
  orderItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  itemImage: {
    width: 40,
    height: 40,
    borderRadius: 6,
    marginRight: 8,
  },
  itemInfo: {
    flex: 1,
  },
  itemBrand: {
    fontSize: 10,
    color: '#6B7280',
  },
  itemName: {
    fontSize: 12,
    fontWeight: '600',
    color: '#1F2937',
  },
  itemPrice: {
    fontSize: 12,
    color: '#374151',
  },
  orderTotal: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 8,
    borderTopWidth: 1,
    borderTopColor: '#F3F4F6',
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
  warningSection: {
    backgroundColor: '#FFFBEB',
    marginHorizontal: 16,
    marginTop: 16,
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: '#FED7AA',
  },
  warningHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  warningTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#92400E',
    marginLeft: 8,
  },
  warningContent: {
    gap: 6,
  },
  warningText: {
    fontSize: 14,
    color: '#92400E',
    lineHeight: 20,
  },
  reasonOption: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    paddingVertical: 12,
    paddingHorizontal: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    marginBottom: 8,
  },
  selectedReasonOption: {
    borderColor: '#EF4444',
    backgroundColor: '#FEF2F2',
  },
  radioButton: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: '#D1D5DB',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
    marginTop: 2,
  },
  selectedRadioButton: {
    borderColor: '#EF4444',
    backgroundColor: '#EF4444',
  },
  reasonContent: {
    flex: 1,
  },
  reasonTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1F2937',
    marginBottom: 2,
  },
  reasonDescription: {
    fontSize: 12,
    color: '#6B7280',
    lineHeight: 16,
  },
  commentsInput: {
    borderWidth: 1,
    borderColor: '#D1D5DB',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 12,
    fontSize: 14,
    color: '#1F2937',
    minHeight: 100,
  },
  refundSection: {
    backgroundColor: '#F0F9FF',
    marginHorizontal: 16,
    marginTop: 16,
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: '#BAE6FD',
  },
  refundHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  refundTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#0C4A6E',
    marginLeft: 8,
  },
  refundBreakdown: {
    gap: 8,
    marginBottom: 12,
  },
  refundRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  refundLabel: {
    fontSize: 14,
    color: '#0369A1',
  },
  refundValue: {
    fontSize: 14,
    color: '#0369A1',
    fontWeight: '600',
  },
  refundDivider: {
    height: 1,
    backgroundColor: '#BAE6FD',
    marginVertical: 8,
  },
  refundTotalLabel: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#0C4A6E',
  },
  refundTotalValue: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#0C4A6E',
  },
  refundDetails: {
    gap: 4,
  },
  refundMethod: {
    fontSize: 12,
    color: '#0369A1',
    fontWeight: '600',
  },
  refundTime: {
    fontSize: 12,
    color: '#0369A1',
  },
  submitContainer: {
    backgroundColor: '#fff',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderTopWidth: 1,
    borderTopColor: '#E5E7EB',
    gap: 8,
  },
  cancelButton: {
    backgroundColor: '#EF4444',
    borderRadius: 8,
    paddingVertical: 16,
    alignItems: 'center',
  },
  disabledCancelButton: {
    backgroundColor: '#F3F4F6',
  },
  cancelButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#fff',
  },
  disabledCancelButtonText: {
    color: '#9CA3AF',
  },
  keepOrderButton: {
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: '#D1D5DB',
    borderRadius: 8,
    paddingVertical: 16,
    alignItems: 'center',
  },
  keepOrderButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#374151',
  },
});