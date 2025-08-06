import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  FlatList,
  Switch,
} from 'react-native';
import { ArrowLeft, Bell, Package, Truck, Star, Gift, CreditCard, Settings, Trash2, Check } from 'lucide-react-native';
import { router } from 'expo-router';

const notifications = [
  {
    id: '1',
    type: 'order',
    title: 'Order Delivered',
    message: 'Your order #ORD001 has been delivered successfully',
    time: '2 hours ago',
    read: false,
    icon: Package,
    color: '#10B981',
  },
  {
    id: '2',
    type: 'shipping',
    title: 'Order Shipped',
    message: 'Your order #ORD002 is on the way. Expected delivery: Tomorrow',
    time: '1 day ago',
    read: false,
    icon: Truck,
    color: '#3B82F6',
  },
  {
    id: '3',
    type: 'review',
    title: 'Review Reminder',
    message: 'How was your recent purchase? Share your experience',
    time: '2 days ago',
    read: true,
    icon: Star,
    color: '#FFD700',
  },
  {
    id: '4',
    type: 'coins',
    title: 'Coins Earned',
    message: 'You earned 150 Aavak Coins from your recent purchase',
    time: '3 days ago',
    read: true,
    icon: Gift,
    color: '#FF6B35',
  },
  {
    id: '5',
    type: 'payment',
    title: 'Payment Successful',
    message: 'Payment of ₹2,999 for order #ORD001 was successful',
    time: '5 days ago',
    read: true,
    icon: CreditCard,
    color: '#8B5CF6',
  },
  {
    id: '6',
    type: 'offer',
    title: 'Special Offer',
    message: 'Get 50% off on electronics. Limited time offer!',
    time: '1 week ago',
    read: true,
    icon: Gift,
    color: '#EF4444',
  },
];

const notificationSettings = [
  {
    id: 'order_updates',
    title: 'Order Updates',
    description: 'Get notified about order status changes',
    enabled: true,
  },
  {
    id: 'shipping_updates',
    title: 'Shipping Updates',
    description: 'Track your package delivery status',
    enabled: true,
  },
  {
    id: 'offers_promotions',
    title: 'Offers & Promotions',
    description: 'Receive notifications about deals and discounts',
    enabled: true,
  },
  {
    id: 'coins_rewards',
    title: 'Coins & Rewards',
    description: 'Get updates about earned coins and rewards',
    enabled: true,
  },
  {
    id: 'price_drops',
    title: 'Price Drops',
    description: 'Alert when items in your wishlist go on sale',
    enabled: false,
  },
  {
    id: 'back_in_stock',
    title: 'Back in Stock',
    description: 'Notify when out-of-stock items are available',
    enabled: false,
  },
];

export default function NotificationsScreen() {
  const [activeTab, setActiveTab] = useState<'notifications' | 'settings'>('notifications');
  const [notificationList, setNotificationList] = useState(notifications);
  const [settings, setSettings] = useState(notificationSettings);
  const [selectedNotifications, setSelectedNotifications] = useState<string[]>([]);
  const [selectionMode, setSelectionMode] = useState(false);

  const unreadCount = notificationList.filter(n => !n.read).length;

  const markAsRead = (id: string) => {
    setNotificationList(prev =>
      prev.map(notification =>
        notification.id === id ? { ...notification, read: true } : notification
      )
    );
  };

  const markAllAsRead = () => {
    setNotificationList(prev =>
      prev.map(notification => ({ ...notification, read: true }))
    );
  };

  const deleteNotification = (id: string) => {
    setNotificationList(prev => prev.filter(n => n.id !== id));
  };

  const deleteSelectedNotifications = () => {
    setNotificationList(prev => 
      prev.filter(n => !selectedNotifications.includes(n.id))
    );
    setSelectedNotifications([]);
    setSelectionMode(false);
  };

  const toggleNotificationSelection = (id: string) => {
    setSelectedNotifications(prev =>
      prev.includes(id)
        ? prev.filter(nId => nId !== id)
        : [...prev, id]
    );
  };

  const toggleSetting = (id: string) => {
    setSettings(prev =>
      prev.map(setting =>
        setting.id === id ? { ...setting, enabled: !setting.enabled } : setting
      )
    );
  };

  const renderNotification = ({ item }: { item: any }) => {
    const IconComponent = item.icon;
    const isSelected = selectedNotifications.includes(item.id);

    return (
      <TouchableOpacity
        style={[
          styles.notificationItem,
          !item.read && styles.unreadNotification,
          isSelected && styles.selectedNotification
        ]}
        onPress={() => {
          if (selectionMode) {
            toggleNotificationSelection(item.id);
          } else {
            markAsRead(item.id);
          }
        }}
        onLongPress={() => {
          if (!selectionMode) {
            setSelectionMode(true);
            toggleNotificationSelection(item.id);
          }
        }}
      >
        <View style={styles.notificationContent}>
          <View style={[styles.notificationIcon, { backgroundColor: `${item.color}20` }]}>
            <IconComponent size={20} color={item.color} />
          </View>
          
          <View style={styles.notificationText}>
            <Text style={[styles.notificationTitle, !item.read && styles.unreadTitle]}>
              {item.title}
            </Text>
            <Text style={styles.notificationMessage} numberOfLines={2}>
              {item.message}
            </Text>
            <Text style={styles.notificationTime}>{item.time}</Text>
          </View>
          
          {selectionMode && (
            <View style={[styles.checkbox, isSelected && styles.checkedBox]}>
              {isSelected && <Check size={16} color="#fff" />}
            </View>
          )}
          
          {!item.read && !selectionMode && (
            <View style={styles.unreadDot} />
          )}
        </View>
      </TouchableOpacity>
    );
  };

  const renderSetting = ({ item }: { item: any }) => (
    <View style={styles.settingItem}>
      <View style={styles.settingInfo}>
        <Text style={styles.settingTitle}>{item.title}</Text>
        <Text style={styles.settingDescription}>{item.description}</Text>
      </View>
      <Switch
        value={item.enabled}
        onValueChange={() => toggleSetting(item.id)}
        trackColor={{ false: '#E5E7EB', true: '#FF6B35' }}
        thumbColor={item.enabled ? '#fff' : '#fff'}
      />
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <ArrowLeft size={24} color="#1F2937" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Notifications</Text>
        {activeTab === 'notifications' && !selectionMode && unreadCount > 0 && (
          <TouchableOpacity onPress={markAllAsRead} style={styles.markAllButton}>
            <Text style={styles.markAllText}>Mark all read</Text>
          </TouchableOpacity>
        )}
        {selectionMode && (
          <TouchableOpacity 
            onPress={() => {
              setSelectionMode(false);
              setSelectedNotifications([]);
            }}
            style={styles.cancelButton}
          >
            <Text style={styles.cancelText}>Cancel</Text>
          </TouchableOpacity>
        )}
      </View>

      {selectionMode && (
        <View style={styles.selectionBar}>
          <Text style={styles.selectionText}>
            {selectedNotifications.length} selected
          </Text>
          <TouchableOpacity 
            onPress={deleteSelectedNotifications}
            style={styles.deleteButton}
            disabled={selectedNotifications.length === 0}
          >
            <Trash2 size={16} color={selectedNotifications.length > 0 ? "#EF4444" : "#9CA3AF"} />
            <Text style={[
              styles.deleteText,
              selectedNotifications.length === 0 && styles.disabledText
            ]}>
              Delete
            </Text>
          </TouchableOpacity>
        </View>
      )}

      <View style={styles.tabsContainer}>
        <TouchableOpacity
          style={[styles.tab, activeTab === 'notifications' && styles.activeTab]}
          onPress={() => setActiveTab('notifications')}
        >
          <Bell size={16} color={activeTab === 'notifications' ? "#FF6B35" : "#6B7280"} />
          <Text style={[styles.tabText, activeTab === 'notifications' && styles.activeTabText]}>
            Notifications
          </Text>
          {unreadCount > 0 && (
            <View style={styles.badge}>
              <Text style={styles.badgeText}>{unreadCount}</Text>
            </View>
          )}
        </TouchableOpacity>
        
        <TouchableOpacity
          style={[styles.tab, activeTab === 'settings' && styles.activeTab]}
          onPress={() => setActiveTab('settings')}
        >
          <Settings size={16} color={activeTab === 'settings' ? "#FF6B35" : "#6B7280"} />
          <Text style={[styles.tabText, activeTab === 'settings' && styles.activeTabText]}>
            Settings
          </Text>
        </TouchableOpacity>
      </View>

      {activeTab === 'notifications' ? (
        notificationList.length > 0 ? (
          <FlatList
            data={notificationList}
            renderItem={renderNotification}
            keyExtractor={(item) => item.id}
            contentContainerStyle={styles.notificationsList}
            showsVerticalScrollIndicator={false}
          />
        ) : (
          <View style={styles.emptyNotifications}>
            <Bell size={64} color="#E5E7EB" />
            <Text style={styles.emptyNotificationsTitle}>No notifications</Text>
            <Text style={styles.emptyNotificationsSubtitle}>
              You're all caught up! New notifications will appear here.
            </Text>
          </View>
        )
      ) : (
        <ScrollView style={styles.settingsContainer} showsVerticalScrollIndicator={false}>
          <Text style={styles.settingsTitle}>Notification Preferences</Text>
          <Text style={styles.settingsSubtitle}>
            Choose what notifications you want to receive
          </Text>
          
          <FlatList
            data={settings}
            renderItem={renderSetting}
            keyExtractor={(item) => item.id}
            scrollEnabled={false}
          />
          
          <View style={styles.settingsFooter}>
            <Text style={styles.footerText}>
              You can change these settings anytime. Some notifications may still be sent for important account and security updates.
            </Text>
          </View>
        </ScrollView>
      )}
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
  markAllButton: {
    padding: 4,
  },
  markAllText: {
    fontSize: 14,
    color: '#FF6B35',
    fontWeight: '600',
  },
  cancelButton: {
    padding: 4,
  },
  cancelText: {
    fontSize: 14,
    color: '#6B7280',
    fontWeight: '600',
  },
  selectionBar: {
    backgroundColor: '#FFF7ED',
    paddingHorizontal: 16,
    paddingVertical: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#FED7AA',
  },
  selectionText: {
    fontSize: 14,
    color: '#EA580C',
    fontWeight: '600',
  },
  deleteButton: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  deleteText: {
    fontSize: 14,
    color: '#EF4444',
    fontWeight: '600',
    marginLeft: 4,
  },
  disabledText: {
    color: '#9CA3AF',
  },
  tabsContainer: {
    backgroundColor: '#fff',
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  tab: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    position: 'relative',
  },
  activeTab: {
    borderBottomWidth: 2,
    borderBottomColor: '#FF6B35',
  },
  tabText: {
    fontSize: 14,
    color: '#6B7280',
    fontWeight: '600',
    marginLeft: 8,
  },
  activeTabText: {
    color: '#FF6B35',
  },
  badge: {
    position: 'absolute',
    top: 8,
    right: '30%',
    backgroundColor: '#EF4444',
    borderRadius: 10,
    minWidth: 20,
    height: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  badgeText: {
    fontSize: 12,
    color: '#fff',
    fontWeight: 'bold',
  },
  notificationsList: {
    padding: 16,
  },
  notificationItem: {
    backgroundColor: '#fff',
    borderRadius: 12,
    marginBottom: 12,
    overflow: 'hidden',
    elevation: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  unreadNotification: {
    borderLeftWidth: 4,
    borderLeftColor: '#FF6B35',
  },
  selectedNotification: {
    backgroundColor: '#FFF7ED',
    borderWidth: 2,
    borderColor: '#FF6B35',
  },
  notificationContent: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    padding: 16,
  },
  notificationIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  notificationText: {
    flex: 1,
  },
  notificationTitle: {
    fontSize: 16,
    color: '#374151',
    marginBottom: 4,
  },
  unreadTitle: {
    fontWeight: 'bold',
    color: '#1F2937',
  },
  notificationMessage: {
    fontSize: 14,
    color: '#6B7280',
    lineHeight: 20,
    marginBottom: 6,
  },
  notificationTime: {
    fontSize: 12,
    color: '#9CA3AF',
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#D1D5DB',
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 12,
  },
  checkedBox: {
    backgroundColor: '#FF6B35',
    borderColor: '#FF6B35',
  },
  unreadDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#FF6B35',
    marginLeft: 12,
    marginTop: 4,
  },
  emptyNotifications: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 32,
  },
  emptyNotificationsTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#374151',
    marginTop: 16,
    marginBottom: 8,
  },
  emptyNotificationsSubtitle: {
    fontSize: 16,
    color: '#9CA3AF',
    textAlign: 'center',
  },
  settingsContainer: {
    flex: 1,
    backgroundColor: '#fff',
  },
  settingsTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1F2937',
    margin: 16,
    marginBottom: 4,
  },
  settingsSubtitle: {
    fontSize: 14,
    color: '#6B7280',
    marginHorizontal: 16,
    marginBottom: 24,
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  settingInfo: {
    flex: 1,
    marginRight: 16,
  },
  settingTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1F2937',
    marginBottom: 4,
  },
  settingDescription: {
    fontSize: 14,
    color: '#6B7280',
    lineHeight: 20,
  },
  settingsFooter: {
    padding: 16,
    marginTop: 24,
  },
  footerText: {
    fontSize: 12,
    color: '#9CA3AF',
    lineHeight: 18,
    textAlign: 'center',
  },
});