import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  FlatList,
} from 'react-native';
import { Gift, Users, Star, ArrowUpRight, History, TrendingUp, ArrowLeft } from 'lucide-react-native';
import { router } from 'expo-router';

const coinHistory = [
  { id: '1', type: 'earned', amount: 150, description: 'Purchase reward', date: '2 hours ago' },
  { id: '2', type: 'redeemed', amount: -50, description: 'Discount applied', date: '1 day ago' },
  { id: '3', type: 'referral', amount: 500, description: 'Friend signup bonus', date: '3 days ago' },
  { id: '4', type: 'earned', amount: 75, description: 'Product review', date: '1 week ago' },
];

const earningOpportunities = [
  {
    id: '1',
    title: 'Refer Friends',
    description: 'Get 500 coins for each friend who signs up',
    icon: Users,
    coins: 500,
    action: 'Share Now',
  },
  {
    id: '2',
    title: 'Write Reviews',
    description: 'Earn up to 100 coins per product review',
    icon: Star,
    coins: 100,
    action: 'Review Products',
  },
  {
    id: '3',
    title: 'Daily Check-in',
    description: 'Get 10 coins every day you visit the app',
    icon: Gift,
    coins: 10,
    action: 'Check In',
  },
  {
    id: '4',
    title: 'Social Sharing',
    description: 'Share products and earn 25 coins per share',
    icon: TrendingUp,
    coins: 25,
    action: 'Start Sharing',
  },
];

export default function CoinsScreen() {
  const [totalCoins, setTotalCoins] = useState(1285);
  const [activeTab, setActiveTab] = useState<'earn' | 'history'>('earn');

  const renderHistoryItem = ({ item }: { item: any }) => (
    <View style={styles.historyItem}>
      <View style={styles.historyLeft}>
        <View style={[
          styles.historyIcon,
          { backgroundColor: item.type === 'earned' || item.type === 'referral' ? '#DCFCE7' : '#FEE2E2' }
        ]}>
          <ArrowUpRight 
            size={16} 
            color={item.type === 'earned' || item.type === 'referral' ? '#16A34A' : '#DC2626'}
            style={{ 
              transform: [{ 
                rotate: item.type === 'earned' || item.type === 'referral' ? '0deg' : '180deg' 
              }] 
            }}
          />
        </View>
        <View style={styles.historyDetails}>
          <Text style={styles.historyDescription}>{item.description}</Text>
          <Text style={styles.historyDate}>{item.date}</Text>
        </View>
      </View>
      <Text style={[
        styles.historyAmount,
        { color: item.amount > 0 ? '#16A34A' : '#DC2626' }
      ]}>
        {item.amount > 0 ? '+' : ''}{item.amount}
      </Text>
    </View>
  );

  const renderEarningItem = ({ item }: { item: any }) => {
    const IconComponent = item.icon;
    return (
      <View style={styles.earningCard}>
        <View style={styles.earningHeader}>
          <View style={styles.earningIconContainer}>
            <IconComponent size={24} color="#FF6B35" />
          </View>
          <Text style={styles.earningCoins}>+{item.coins}</Text>
        </View>
        <Text style={styles.earningTitle}>{item.title}</Text>
        <Text style={styles.earningDescription}>{item.description}</Text>
        <TouchableOpacity style={styles.earningButton}>
          <Text style={styles.earningButtonText}>{item.action}</Text>
        </TouchableOpacity>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <ArrowLeft size={24} color="#1F2937" />
        </TouchableOpacity>
        <Text style={styles.title}>Aavak Coins</Text>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Coins Balance */}
        <View style={styles.balanceCard}>
          <View style={styles.balanceHeader}>
            <Text style={styles.balanceLabel}>Your Balance</Text>
            <TouchableOpacity style={styles.infoButton}>
              <Text style={styles.infoText}>ℹ️</Text>
            </TouchableOpacity>
          </View>
          <Text style={styles.balanceAmount}>{totalCoins}</Text>
          <Text style={styles.balanceSubtext}>coins</Text>
          <View style={styles.balanceActions}>
            <TouchableOpacity style={styles.actionButton}>
              <Text style={styles.actionButtonText}>Redeem Coins</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.actionButton, styles.secondaryButton]}>
              <Text style={[styles.actionButtonText, styles.secondaryButtonText]}>Transfer</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Quick Stats */}
        <View style={styles.statsContainer}>
          <View style={styles.statCard}>
            <Text style={styles.statValue}>2,450</Text>
            <Text style={styles.statLabel}>Total Earned</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statValue}>1,165</Text>
            <Text style={styles.statLabel}>Total Redeemed</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statValue}>12</Text>
            <Text style={styles.statLabel}>Referrals</Text>
          </View>
        </View>

        {/* Tabs */}
        <View style={styles.tabContainer}>
          <TouchableOpacity
            style={[styles.tab, activeTab === 'earn' && styles.activeTab]}
            onPress={() => setActiveTab('earn')}
          >
            <Text style={[styles.tabText, activeTab === 'earn' && styles.activeTabText]}>
              Earn Coins
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.tab, activeTab === 'history' && styles.activeTab]}
            onPress={() => setActiveTab('history')}
          >
            <Text style={[styles.tabText, activeTab === 'history' && styles.activeTabText]}>
              History
            </Text>
          </TouchableOpacity>
        </View>

        {/* Tab Content */}
        {activeTab === 'earn' ? (
          <View style={styles.tabContent}>
            <FlatList
              data={earningOpportunities}
              renderItem={renderEarningItem}
              keyExtractor={(item) => item.id}
              numColumns={2}
              columnWrapperStyle={styles.earningRow}
              scrollEnabled={false}
            />
          </View>
        ) : (
          <View style={styles.tabContent}>
            <View style={styles.historyHeader}>
              <History size={20} color="#374151" />
              <Text style={styles.historyTitle}>Transaction History</Text>
            </View>
            <FlatList
              data={coinHistory}
              renderItem={renderHistoryItem}
              keyExtractor={(item) => item.id}
              scrollEnabled={false}
            />
          </View>
        )}

        {/* Referral Section */}
        <View style={styles.referralCard}>
          <Text style={styles.referralTitle}>🎉 Supercharge Your Earnings!</Text>
          <Text style={styles.referralDescription}>
            Invite friends and earn 500 coins for each successful referral. Plus, your friend gets 200 bonus coins too!
          </Text>
          <TouchableOpacity style={styles.referralButton}>
            <Text style={styles.referralButtonText}>Start Referring</Text>
          </TouchableOpacity>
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
    padding: 4,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1F2937',
  },
  balanceCard: {
    backgroundColor: '#FF6B35',
    marginHorizontal: 16,
    marginTop: 16,
    borderRadius: 20,
    padding: 24,
    alignItems: 'center',
  },
  balanceHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  balanceLabel: {
    fontSize: 16,
    color: '#FED7AA',
    marginRight: 8,
  },
  infoButton: {
    width: 20,
    height: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  infoText: {
    fontSize: 14,
  },
  balanceAmount: {
    fontSize: 48,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 4,
  },
  balanceSubtext: {
    fontSize: 18,
    color: '#FED7AA',
    marginBottom: 24,
  },
  balanceActions: {
    flexDirection: 'row',
    gap: 12,
  },
  actionButton: {
    backgroundColor: '#fff',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 25,
  },
  actionButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#FF6B35',
  },
  secondaryButton: {
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: '#fff',
  },
  secondaryButtonText: {
    color: '#fff',
  },
  statsContainer: {
    flexDirection: 'row',
    marginHorizontal: 16,
    marginTop: 16,
    gap: 12,
  },
  statCard: {
    flex: 1,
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
  statValue: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1F2937',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    color: '#6B7280',
    textAlign: 'center',
  },
  tabContainer: {
    flexDirection: 'row',
    marginHorizontal: 16,
    marginTop: 24,
    backgroundColor: '#E5E7EB',
    borderRadius: 12,
    padding: 4,
  },
  tab: {
    flex: 1,
    paddingVertical: 12,
    alignItems: 'center',
    borderRadius: 8,
  },
  activeTab: {
    backgroundColor: '#fff',
    elevation: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  tabText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#6B7280',
  },
  activeTabText: {
    color: '#1F2937',
  },
  tabContent: {
    marginTop: 20,
  },
  earningRow: {
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    marginBottom: 16,
  },
  earningCard: {
    width: '48%',
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 16,
    elevation: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  earningHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  earningIconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#FEF3C7',
    justifyContent: 'center',
    alignItems: 'center',
  },
  earningCoins: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#FFD700',
  },
  earningTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1F2937',
    marginBottom: 6,
  },
  earningDescription: {
    fontSize: 12,
    color: '#6B7280',
    marginBottom: 16,
    lineHeight: 16,
  },
  earningButton: {
    backgroundColor: '#FF6B35',
    borderRadius: 8,
    paddingVertical: 8,
    alignItems: 'center',
  },
  earningButtonText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#fff',
  },
  historyHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 16,
    marginBottom: 16,
  },
  historyTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#374151',
    marginLeft: 8,
  },
  historyItem: {
    backgroundColor: '#fff',
    marginHorizontal: 16,
    marginBottom: 8,
    borderRadius: 12,
    padding: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    elevation: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  historyLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  historyIcon: {
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  historyDetails: {
    flex: 1,
  },
  historyDescription: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1F2937',
    marginBottom: 2,
  },
  historyDate: {
    fontSize: 12,
    color: '#6B7280',
  },
  historyAmount: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  referralCard: {
    backgroundColor: '#F0F9FF',
    marginHorizontal: 16,
    marginTop: 24,
    marginBottom: 20,
    borderRadius: 16,
    padding: 20,
    borderWidth: 1,
    borderColor: '#0EA5E9',
  },
  referralTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1F2937',
    marginBottom: 8,
    textAlign: 'center',
  },
  referralDescription: {
    fontSize: 14,
    color: '#374151',
    textAlign: 'center',
    lineHeight: 20,
    marginBottom: 16,
  },
  referralButton: {
    backgroundColor: '#0EA5E9',
    borderRadius: 12,
    paddingVertical: 12,
    alignItems: 'center',
  },
  referralButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#fff',
  },
});