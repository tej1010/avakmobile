import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  FlatList,
  Alert,
} from 'react-native';
import { ArrowLeft, Plus, MapPin, Chrome as Home, Briefcase, CreditCard as Edit, Trash2, Check } from 'lucide-react-native';
import { router } from 'expo-router';

const addresses = [
  {
    id: '1',
    type: 'home',
    name: 'Rahul Sharma',
    phone: '+91 98765 43210',
    address: '123, Green Valley Apartments',
    area: 'Bandra West',
    city: 'Mumbai',
    state: 'Maharashtra',
    pincode: '400050',
    landmark: 'Near Bandra Station',
    isDefault: true,
  },
  {
    id: '2',
    type: 'work',
    name: 'Rahul Sharma',
    phone: '+91 98765 43210',
    address: '456, Tech Park, Floor 5',
    area: 'Powai',
    city: 'Mumbai',
    state: 'Maharashtra',
    pincode: '400076',
    landmark: 'Opposite Hiranandani Gardens',
    isDefault: false,
  },
  {
    id: '3',
    type: 'other',
    name: 'Priya Sharma',
    phone: '+91 87654 32109',
    address: '789, Sunset Residency',
    area: 'Andheri East',
    city: 'Mumbai',
    state: 'Maharashtra',
    pincode: '400069',
    landmark: 'Near Metro Station',
    isDefault: false,
  },
];

export default function AddressesScreen() {
  const [addressList, setAddressList] = useState(addresses);

  const getAddressIcon = (type: string) => {
    switch (type) {
      case 'home':
        return <Home size={20} color="#10B981" />;
      case 'work':
        return <Briefcase size={20} color="#3B82F6" />;
      default:
        return <MapPin size={20} color="#6B7280" />;
    }
  };

  const getAddressTypeLabel = (type: string) => {
    switch (type) {
      case 'home':
        return 'Home';
      case 'work':
        return 'Work';
      default:
        return 'Other';
    }
  };

  const setAsDefault = (id: string) => {
    setAddressList(prev =>
      prev.map(address => ({
        ...address,
        isDefault: address.id === id
      }))
    );
  };

  const deleteAddress = (id: string) => {
    Alert.alert(
      'Delete Address',
      'Are you sure you want to delete this address?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => {
            setAddressList(prev => prev.filter(address => address.id !== id));
          }
        }
      ]
    );
  };

  const renderAddress = ({ item }: { item: any }) => (
    <View style={styles.addressCard}>
      <View style={styles.addressHeader}>
        <View style={styles.addressTypeContainer}>
          {getAddressIcon(item.type)}
          <Text style={styles.addressType}>{getAddressTypeLabel(item.type)}</Text>
          {item.isDefault && (
            <View style={styles.defaultBadge}>
              <Text style={styles.defaultText}>Default</Text>
            </View>
          )}
        </View>
        
        <View style={styles.addressActions}>
          <TouchableOpacity 
            style={styles.actionButton}
            onPress={() => router.push(`/profile/edit-address/${item.id}`)}
          >
            <Edit size={16} color="#6B7280" />
          </TouchableOpacity>
          <TouchableOpacity 
            style={styles.actionButton}
            onPress={() => deleteAddress(item.id)}
          >
            <Trash2 size={16} color="#EF4444" />
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.addressContent}>
        <Text style={styles.addressName}>{item.name}</Text>
        <Text style={styles.addressPhone}>{item.phone}</Text>
        
        <Text style={styles.addressText}>
          {item.address}, {item.area}
        </Text>
        <Text style={styles.addressText}>
          {item.city}, {item.state} - {item.pincode}
        </Text>
        
        {item.landmark && (
          <Text style={styles.landmark}>Landmark: {item.landmark}</Text>
        )}
      </View>

      {!item.isDefault && (
        <TouchableOpacity 
          style={styles.setDefaultButton}
          onPress={() => setAsDefault(item.id)}
        >
          <Check size={16} color="#10B981" />
          <Text style={styles.setDefaultText}>Set as Default</Text>
        </TouchableOpacity>
      )}
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <ArrowLeft size={24} color="#1F2937" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Manage Addresses</Text>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <TouchableOpacity 
          style={styles.addAddressButton}
          onPress={() => router.push('/profile/add-address')}
        >
          <Plus size={20} color="#FF6B35" />
          <Text style={styles.addAddressText}>Add New Address</Text>
        </TouchableOpacity>

        <FlatList
          data={addressList}
          renderItem={renderAddress}
          keyExtractor={(item) => item.id}
          scrollEnabled={false}
          contentContainerStyle={styles.addressesList}
        />

        <View style={styles.addressTips}>
          <Text style={styles.tipsTitle}>💡 Address Tips</Text>
          <View style={styles.tipsList}>
            <Text style={styles.tipItem}>• Add multiple addresses for faster checkout</Text>
            <Text style={styles.tipItem}>• Set your most used address as default</Text>
            <Text style={styles.tipItem}>• Include landmarks for easier delivery</Text>
            <Text style={styles.tipItem}>• Keep your phone number updated</Text>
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
  addAddressButton: {
    backgroundColor: '#fff',
    marginHorizontal: 16,
    marginTop: 16,
    borderRadius: 12,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: '#FF6B35',
    borderStyle: 'dashed',
  },
  addAddressText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FF6B35',
    marginLeft: 8,
  },
  addressesList: {
    paddingHorizontal: 16,
    paddingTop: 16,
  },
  addressCard: {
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
  addressHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  addressTypeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  addressType: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1F2937',
    marginLeft: 8,
  },
  defaultBadge: {
    backgroundColor: '#DCFCE7',
    borderRadius: 12,
    paddingHorizontal: 8,
    paddingVertical: 2,
    marginLeft: 12,
  },
  defaultText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#16A34A',
  },
  addressActions: {
    flexDirection: 'row',
  },
  actionButton: {
    padding: 8,
    marginLeft: 4,
  },
  addressContent: {
    padding: 16,
  },
  addressName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1F2937',
    marginBottom: 4,
  },
  addressPhone: {
    fontSize: 14,
    color: '#6B7280',
    marginBottom: 8,
  },
  addressText: {
    fontSize: 14,
    color: '#374151',
    lineHeight: 20,
    marginBottom: 2,
  },
  landmark: {
    fontSize: 14,
    color: '#6B7280',
    fontStyle: 'italic',
    marginTop: 4,
  },
  setDefaultButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 12,
    borderTopWidth: 1,
    borderTopColor: '#F3F4F6',
    backgroundColor: '#F9FAFB',
  },
  setDefaultText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#10B981',
    marginLeft: 6,
  },
  addressTips: {
    backgroundColor: '#fff',
    marginHorizontal: 16,
    marginTop: 8,
    marginBottom: 20,
    borderRadius: 12,
    padding: 16,
    elevation: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  tipsTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1F2937',
    marginBottom: 12,
  },
  tipsList: {
    gap: 6,
  },
  tipItem: {
    fontSize: 14,
    color: '#6B7280',
    lineHeight: 20,
  },
});