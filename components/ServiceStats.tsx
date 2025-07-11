import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useTheme } from '@/hooks/useTheme';
import { createThemedStyles } from '@/hooks/useTheme';
import { Ionicons } from '@expo/vector-icons';

interface ServiceStatsProps {
  totalSpent: number;
  lastService: string;
  nextService: string;
  serviceCount: number;
}

const ServiceStats: React.FC<ServiceStatsProps> = ({
  totalSpent,
  lastService,
  nextService,
  serviceCount,
}) => {
  const { theme } = useTheme();
  const styles = useStyles();

  const StatCard = ({ icon, title, value }: { icon: string; title: string; value: string }) => (
    <View style={styles.statCard}>
      <View style={styles.statIcon}>
        <Ionicons name={icon as any} size={20} color={theme.colors.primary} />
      </View>
      <View>
        <Text style={styles.statValue}>{value}</Text>
        <Text style={styles.statTitle}>{title}</Text>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <StatCard 
        icon="cash-outline" 
        title="Total Spent" 
        value={`$${totalSpent.toFixed(2)}`} 
      />
      <StatCard 
        icon="calendar-outline" 
        title="Last Service" 
        value={lastService || 'N/A'} 
      />
      <StatCard 
        icon="alarm-outline" 
        title="Next Service" 
        value={nextService || 'N/A'} 
      />
      <StatCard 
        icon="document-text-outline" 
        title="Total Services" 
        value={serviceCount.toString()} 
      />
    </View>
  );
};

const useStyles = createThemedStyles((theme) => StyleSheet.create({
  container: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 16,
    justifyContent: 'space-between',
  },
  statCard: {
    width: '48%',
    backgroundColor: theme.colors.card,
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  statIcon: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: `${theme.colors.primary}20`,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  statValue: {
    fontSize: 16,
    fontWeight: '600',
    color: theme.colors.text.primary,
    marginBottom: 2,
  },
  statTitle: {
    fontSize: 12,
    color: theme.colors.text.secondary,
  },
}));

export default ServiceStats;
