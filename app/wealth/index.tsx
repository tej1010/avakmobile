import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  Image,
} from 'react-native';
import { ArrowLeft, TrendingUp, Eye, EyeOff, Plus, ArrowUpRight, Target, ChartPie as PieChart, ChartBar as BarChart3 } from 'lucide-react-native';
import { router } from 'expo-router';

const topFunds = [
  {
    id: '1',
    name: 'Axis Bluechip Fund',
    category: 'Large Cap',
    returns: '12.5%',
    risk: 'Moderate',
    minSip: 500,
    rating: 4.2,
  },
  {
    id: '2',
    name: 'Mirae Asset Large Cap',
    category: 'Large Cap',
    returns: '11.8%',
    risk: 'Low',
    minSip: 1000,
    rating: 4.5,
  },
  {
    id: '3',
    name: 'SBI Small Cap Fund',
    category: 'Small Cap',
    returns: '15.2%',
    risk: 'High',
    minSip: 500,
    rating: 4.0,
  },
];

const quickActions = [
  { id: '1', title: 'Start SIP', icon: Target, color: '#10B981' },
  { id: '2', title: 'Explore Funds', icon: PieChart, color: '#3B82F6' },
  { id: '3', title: 'Portfolio', icon: BarChart3, color: '#8B5CF6' },
];

export default function WealthHomeScreen() {
  const [balanceVisible, setBalanceVisible] = useState(true);
  const [totalInvestment] = useState(125000);
  const [currentValue] = useState(142350);
  const [totalReturns] = useState(17350);
  const [returnsPercentage] = useState(13.88);

  const renderFund = (fund: any) => (
    <TouchableOpacity key={fund.id} style={styles.fundCard}>
      <View style={styles.fundHeader}>
        <View style={styles.fundInfo}>
          <Text style={styles.fundName}>{fund.name}</Text>
          <Text style={styles.fundCategory}>{fund.category}</Text>
        </View>
        <View style={styles.fundReturns}>
          <Text style={styles.returnsText}>{fund.returns}</Text>
          <Text style={styles.returnsLabel}>1Y Returns</Text>
        </View>
      </View>
      
      <View style={styles.fundDetails}>
        <View style={styles.fundDetail}>
          <Text style={styles.detailLabel}>Min SIP</Text>
          <Text style={styles.detailValue}>₹{fund.minSip}</Text>
        </View>
        <View style={styles.fundDetail}>
          <Text style={styles.detailLabel}>Risk</Text>
          <Text style={[styles.detailValue, { 
            color: fund.risk === 'Low' ? '#10B981' : fund.risk === 'Moderate' ? '#F59E0B' : '#EF4444' 
          }]}>
            {fund.risk}
          </Text>
        </View>
        <View style={styles.fundDetail}>
          <Text style={styles.detailLabel}>Rating</Text>
          <Text style={styles.detailValue}>⭐ {fund.rating}</Text>
        </View>
      </View>
      
      <TouchableOpacity style={styles.investButton}>
        <Text style={styles.investButtonText}>Invest Now</Text>
      </TouchableOpacity>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
            <ArrowLeft size={24} color="#1F2937" />
          </TouchableOpacity>
          <View style={styles.headerContent}>
            <Text style={styles.headerTitle}>Aavak Wealth</Text>
            <Text style={styles.headerSubtitle}>Mutual Funds & Investments</Text>
          </View>
        </View>

        {/* Portfolio Summary */}
        <View style={styles.portfolioCard}>
          <View style={styles.portfolioHeader}>
            <Text style={styles.portfolioTitle}>Your Portfolio</Text>
            <TouchableOpacity onPress={() => setBalanceVisible(!balanceVisible)}>
              {balanceVisible ? <Eye size={20} color="#6B7280" /> : <EyeOff size={20} color="#6B7280" />}
            </TouchableOpacity>
          </View>
          
          <View style={styles.portfolioValues}>
            <View style={styles.portfolioValue}>
              <Text style={styles.valueLabel}>Current Value</Text>
              <Text style={styles.valueAmount}>
                {balanceVisible ? `₹${currentValue.toLocaleString()}` : '₹••••••'}
              </Text>
            </View>
            <View style={styles.portfolioValue}>
              <Text style={styles.valueLabel}>Total Returns</Text>
              <Text style={[styles.valueAmount, styles.returnsAmount]}>
                {balanceVisible ? `+₹${totalReturns.toLocaleString()} (${returnsPercentage}%)` : '+₹••••••'}
              </Text>
            </View>
          </View>
          
          <View style={styles.portfolioActions}>
            <TouchableOpacity style={styles.actionButton}>
              <Plus size={16} color="#fff" />
              <Text style={styles.actionButtonText}>Invest More</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.actionButton, styles.secondaryAction]}>
              <ArrowUpRight size={16} color="#10B981" />
              <Text style={[styles.actionButtonText, styles.secondaryActionText]}>View Details</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Quick Actions */}
        <View style={styles.quickActionsContainer}>
          {quickActions.map((action) => {
            const IconComponent = action.icon;
            return (
              <TouchableOpacity key={action.id} style={styles.quickActionCard}>
                <View style={[styles.quickActionIcon, { backgroundColor: `${action.color}20` }]}>
                  <IconComponent size={24} color={action.color} />
                </View>
                <Text style={styles.quickActionText}>{action.title}</Text>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Market Insights */}
        <View style={styles.insightsCard}>
          <Text style={styles.insightsTitle}>💡 Market Insights</Text>
          <Text style={styles.insightsText}>
            Large cap funds are showing steady growth this quarter. Consider diversifying your portfolio with mid-cap funds for better returns.
          </Text>
          <TouchableOpacity style={styles.insightsButton}>
            <Text style={styles.insightsButtonText}>Learn More</Text>
          </TouchableOpacity>
        </View>

        {/* Top Performing Funds */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Top Performing Funds</Text>
            <TouchableOpacity>
              <Text style={styles.viewAllText}>View All</Text>
            </TouchableOpacity>
          </View>
          
          {topFunds.map(renderFund)}
        </View>

        {/* Investment Goals */}
        <View style={styles.goalsSection}>
          <Text style={styles.goalsTitle}>🎯 Start Your Investment Journey</Text>
          <View style={styles.goalsList}>
            <TouchableOpacity style={styles.goalItem}>
              <Text style={styles.goalEmoji}>🏠</Text>
              <View style={styles.goalContent}>
                <Text style={styles.goalName}>Dream Home</Text>
                <Text style={styles.goalDescription}>Plan for your dream home with SIP</Text>
              </View>
            </TouchableOpacity>
            
            <TouchableOpacity style={styles.goalItem}>
              <Text style={styles.goalEmoji}>🎓</Text>
              <View style={styles.goalContent}>
                <Text style={styles.goalName}>Child Education</Text>
                <Text style={styles.goalDescription}>Secure your child's future</Text>
              </View>
            </TouchableOpacity>
            
            <TouchableOpacity style={styles.goalItem}>
              <Text style={styles.goalEmoji}>🏖️</Text>
              <View style={styles.goalContent}>
                <Text style={styles.goalName}>Retirement</Text>
                <Text style={styles.goalDescription}>Plan for a comfortable retirement</Text>
              </View>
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
  portfolioCard: {
    backgroundColor: '#10B981',
    marginHorizontal: 16,
    marginTop: 16,
    borderRadius: 20,
    padding: 20,
  },
  portfolioHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  portfolioTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
  },
  portfolioValues: {
    marginBottom: 20,
  },
  portfolioValue: {
    marginBottom: 12,
  },
  valueLabel: {
    fontSize: 14,
    color: '#D1FAE5',
    marginBottom: 4,
  },
  valueAmount: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
  },
  returnsAmount: {
    fontSize: 18,
  },
  portfolioActions: {
    flexDirection: 'row',
    gap: 12,
  },
  actionButton: {
    flex: 1,
    backgroundColor: '#fff',
    borderRadius: 12,
    paddingVertical: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  actionButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#10B981',
  },
  secondaryAction: {
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: '#fff',
  },
  secondaryActionText: {
    color: '#fff',
  },
  quickActionsContainer: {
    flexDirection: 'row',
    marginHorizontal: 16,
    marginTop: 20,
    gap: 12,
  },
  quickActionCard: {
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
  quickActionIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  quickActionText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#374151',
    textAlign: 'center',
  },
  insightsCard: {
    backgroundColor: '#FEF3C7',
    marginHorizontal: 16,
    marginTop: 20,
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: '#FCD34D',
  },
  insightsTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#92400E',
    marginBottom: 8,
  },
  insightsText: {
    fontSize: 14,
    color: '#92400E',
    lineHeight: 20,
    marginBottom: 12,
  },
  insightsButton: {
    alignSelf: 'flex-start',
  },
  insightsButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#D97706',
  },
  section: {
    marginTop: 32,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginHorizontal: 16,
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1F2937',
  },
  viewAllText: {
    fontSize: 14,
    color: '#10B981',
    fontWeight: '600',
  },
  fundCard: {
    backgroundColor: '#fff',
    marginHorizontal: 16,
    marginBottom: 12,
    borderRadius: 12,
    padding: 16,
    elevation: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  fundHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  fundInfo: {
    flex: 1,
  },
  fundName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1F2937',
    marginBottom: 4,
  },
  fundCategory: {
    fontSize: 14,
    color: '#6B7280',
  },
  fundReturns: {
    alignItems: 'flex-end',
  },
  returnsText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#10B981',
  },
  returnsLabel: {
    fontSize: 12,
    color: '#6B7280',
  },
  fundDetails: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  fundDetail: {
    alignItems: 'center',
  },
  detailLabel: {
    fontSize: 12,
    color: '#6B7280',
    marginBottom: 4,
  },
  detailValue: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1F2937',
  },
  investButton: {
    backgroundColor: '#10B981',
    borderRadius: 8,
    paddingVertical: 10,
    alignItems: 'center',
  },
  investButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#fff',
  },
  goalsSection: {
    backgroundColor: '#fff',
    marginHorizontal: 16,
    marginTop: 32,
    marginBottom: 20,
    borderRadius: 16,
    padding: 20,
    elevation: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  goalsTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1F2937',
    marginBottom: 16,
    textAlign: 'center',
  },
  goalsList: {
    gap: 12,
  },
  goalItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    backgroundColor: '#F9FAFB',
    borderRadius: 12,
  },
  goalEmoji: {
    fontSize: 24,
    marginRight: 12,
  },
  goalContent: {
    flex: 1,
  },
  goalName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1F2937',
    marginBottom: 2,
  },
  goalDescription: {
    fontSize: 14,
    color: '#6B7280',
  },
});