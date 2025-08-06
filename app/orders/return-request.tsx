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
import { ArrowLeft, Package, Camera, CircleCheck as CheckCircle, CircleAlert as AlertCircle, Upload } from 'lucide-react-native';
import { router, useLocalSearchParams } from 'expo-router';

const returnReasons = [
  { id: '1', reason: 'Product damaged/defective', description: 'Item received was damaged or not working' },
  { id: '2', reason: 'Wrong item received', description: 'Received different product than ordered' },
  { id: '3', reason: 'Size/fit issues', description: 'Product size does not fit as expected' },
  { id: '4', reason: 'Quality not as expected', description: 'Product quality is below expectations' },
  { id: '5', reason: 'Changed my mind', description: 'No longer need this product' },
  { id: '6', reason: 'Better price available', description: 'Found the same product at a better price' },
  { id: '7', reason: 'Other', description: 'Please specify in comments' },
];

const returnMethods = [
  { id: 'pickup', title: 'Free Pickup', subtitle: 'We will pick up from your address', recommended: true },
  { id: 'drop', title: 'Drop at Store', subtitle: 'Drop at nearest Aavak store', recommended: false },
];

export default function ReturnRequestScreen() {
  const { orderId, itemId } = useLocalSearchParams();
  const [selectedReason, setSelectedReason] = useState<string | null>(null);
  const [selectedMethod, setSelectedMethod] = useState('pickup');
  const [comments, setComments] = useState('');
  const [uploadedImages, setUploadedImages] = useState<string[]>([]);

  const handleImageUpload = () => {
    // Simulate image upload
    Alert.alert('Image Upload', 'Camera/Gallery functionality would be implemented here');
  };

  const handleSubmitReturn = () => {
    if (!selectedReason) {
      Alert.alert('Error', 'Please select a reason for return');
      return;
    }

    Alert.alert(
      'Return Request Submitted',
      'Your return request has been submitted successfully. You will receive a confirmation email shortly.',
      [
        {
          text: 'OK',
          onPress: () => router.back(),
        },
      ]
    );
  };

  const selectedReasonData = returnReasons.find(r => r.id === selectedReason);

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <ArrowLeft size={24} color="#1F2937" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Return Request</Text>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Product Info */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Product Details</Text>
          <Text style={styles.orderReference}>Order #{orderId}</Text>
          <View style={styles.productCard}>
            <Image 
              source={{ uri: 'https://images.pexels.com/photos/3394650/pexels-photo-3394650.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&fit=crop' }} 
              style={styles.productImage} 
            />
            <View style={styles.productInfo}>
              <Text style={styles.productBrand}>AudioTech</Text>
              <Text style={styles.productName}>Premium Wireless Headphones</Text>
              <Text style={styles.productPrice}>₹2,999</Text>
              <Text style={styles.orderInfo}>Order #ORD001 • Delivered on Jan 18, 2024</Text>
            </View>
          </View>
        </View>

        {/* Return Reason */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Reason for Return *</Text>
          <Text style={styles.sectionSubtitle}>Please select the reason that best describes your issue</Text>
          
          {returnReasons.map((reason) => (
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

        {/* Upload Images */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Upload Images (Optional)</Text>
          <Text style={styles.sectionSubtitle}>
            Help us process your return faster by uploading images of the product
          </Text>
          
          <TouchableOpacity style={styles.uploadButton} onPress={handleImageUpload}>
            <Camera size={24} color="#6B7280" />
            <Text style={styles.uploadButtonText}>Take Photo or Upload</Text>
          </TouchableOpacity>
          
          {uploadedImages.length > 0 && (
            <View style={styles.uploadedImages}>
              {uploadedImages.map((image, index) => (
                <Image key={index} source={{ uri: image }} style={styles.uploadedImage} />
              ))}
            </View>
          )}
        </View>

        {/* Additional Comments */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Additional Comments</Text>
          <Text style={styles.sectionSubtitle}>
            Please provide any additional details about the issue
          </Text>
          
          <TextInput
            style={styles.commentsInput}
            placeholder="Describe the issue in detail..."
            multiline
            numberOfLines={4}
            value={comments}
            onChangeText={setComments}
            textAlignVertical="top"
          />
        </View>

        {/* Return Method */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Return Method</Text>
          <Text style={styles.sectionSubtitle}>Choose how you want to return the product</Text>
          
          {returnMethods.map((method) => (
            <TouchableOpacity
              key={method.id}
              style={[
                styles.methodOption,
                selectedMethod === method.id && styles.selectedMethodOption
              ]}
              onPress={() => setSelectedMethod(method.id)}
            >
              <View style={[
                styles.radioButton,
                selectedMethod === method.id && styles.selectedRadioButton
              ]}>
                {selectedMethod === method.id && (
                  <CheckCircle size={16} color="#fff" />
                )}
              </View>
              <View style={styles.methodContent}>
                <View style={styles.methodHeader}>
                  <Text style={styles.methodTitle}>{method.title}</Text>
                  {method.recommended && (
                    <View style={styles.recommendedBadge}>
                      <Text style={styles.recommendedText}>Recommended</Text>
                    </View>
                  )}
                </View>
                <Text style={styles.methodSubtitle}>{method.subtitle}</Text>
              </View>
            </TouchableOpacity>
          ))}
        </View>

        {/* Return Policy Info */}
        <View style={styles.policySection}>
          <View style={styles.policyHeader}>
            <AlertCircle size={20} color="#F59E0B" />
            <Text style={styles.policyTitle}>Return Policy</Text>
          </View>
          <View style={styles.policyContent}>
            <Text style={styles.policyText}>• Returns are accepted within 7 days of delivery</Text>
            <Text style={styles.policyText}>• Product should be in original condition with tags</Text>
            <Text style={styles.policyText}>• Refund will be processed within 5-7 business days</Text>
            <Text style={styles.policyText}>• Return pickup is free for defective/wrong items</Text>
          </View>
        </View>

        {/* Expected Refund */}
        {selectedReasonData && (
          <View style={styles.refundSection}>
            <Text style={styles.refundTitle}>Expected Refund</Text>
            <View style={styles.refundBreakdown}>
              <View style={styles.refundRow}>
                <Text style={styles.refundLabel}>Product Price</Text>
                <Text style={styles.refundValue}>₹2,999</Text>
              </View>
              <View style={styles.refundRow}>
                <Text style={styles.refundLabel}>Shipping (if applicable)</Text>
                <Text style={styles.refundValue}>₹0</Text>
              </View>
              <View style={styles.refundDivider} />
              <View style={styles.refundRow}>
                <Text style={styles.refundTotalLabel}>Total Refund</Text>
                <Text style={styles.refundTotalValue}>₹2,999</Text>
              </View>
            </View>
            <Text style={styles.refundNote}>
              Refund will be credited to your original payment method
            </Text>
          </View>
        )}
      </ScrollView>

      {/* Submit Button */}
      <View style={styles.submitContainer}>
        <TouchableOpacity 
          style={[
            styles.submitButton,
            !selectedReason && styles.disabledSubmitButton
          ]}
          onPress={handleSubmitReturn}
          disabled={!selectedReason}
        >
          <Text style={[
            styles.submitButtonText,
            !selectedReason && styles.disabledSubmitButtonText
          ]}>
            Submit Return Request
          </Text>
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
  productCard: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  productImage: {
    width: 80,
    height: 80,
    borderRadius: 8,
    marginRight: 12,
  },
  productInfo: {
    flex: 1,
  },
  productBrand: {
    fontSize: 12,
    color: '#6B7280',
    marginBottom: 2,
  },
  productName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1F2937',
    marginBottom: 4,
  },
  productPrice: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1F2937',
    marginBottom: 4,
  },
  orderInfo: {
    fontSize: 12,
    color: '#9CA3AF',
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
    borderColor: '#FF6B35',
    backgroundColor: '#FFF7ED',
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
    borderColor: '#FF6B35',
    backgroundColor: '#FF6B35',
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
  uploadButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: '#D1D5DB',
    borderStyle: 'dashed',
    borderRadius: 8,
    paddingVertical: 20,
    paddingHorizontal: 16,
  },
  uploadButtonText: {
    fontSize: 14,
    color: '#6B7280',
    fontWeight: '600',
    marginLeft: 8,
  },
  uploadedImages: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: 12,
    gap: 8,
  },
  uploadedImage: {
    width: 80,
    height: 80,
    borderRadius: 8,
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
  methodOption: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    paddingVertical: 12,
    paddingHorizontal: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    marginBottom: 8,
  },
  selectedMethodOption: {
    borderColor: '#FF6B35',
    backgroundColor: '#FFF7ED',
  },
  methodContent: {
    flex: 1,
  },
  methodHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 2,
  },
  methodTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1F2937',
    marginRight: 8,
  },
  recommendedBadge: {
    backgroundColor: '#10B981',
    borderRadius: 4,
    paddingHorizontal: 6,
    paddingVertical: 2,
  },
  recommendedText: {
    fontSize: 10,
    color: '#fff',
    fontWeight: '600',
  },
  methodSubtitle: {
    fontSize: 12,
    color: '#6B7280',
  },
  policySection: {
    backgroundColor: '#FFFBEB',
    marginHorizontal: 16,
    marginTop: 16,
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: '#FED7AA',
  },
  policyHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  policyTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#92400E',
    marginLeft: 8,
  },
  policyContent: {
    gap: 6,
  },
  policyText: {
    fontSize: 14,
    color: '#92400E',
    lineHeight: 20,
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
  refundTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#0C4A6E',
    marginBottom: 12,
  },
  refundBreakdown: {
    gap: 8,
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
  refundNote: {
    fontSize: 12,
    color: '#0369A1',
    marginTop: 8,
    fontStyle: 'italic',
  },
  submitContainer: {
    backgroundColor: '#fff',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderTopWidth: 1,
    borderTopColor: '#E5E7EB',
  },
  submitButton: {
    backgroundColor: '#FF6B35',
    borderRadius: 8,
    paddingVertical: 16,
    alignItems: 'center',
  },
  disabledSubmitButton: {
    backgroundColor: '#F3F4F6',
  },
  submitButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#fff',
  },
  disabledSubmitButtonText: {
    color: '#9CA3AF',
  },
});