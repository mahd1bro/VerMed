import React, { useEffect } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useStore } from '../state/store';
import Card from '../components/Card';
import StatusBadge from '../components/StatusBadge';
import { COLORS, SPACING, FONT_SIZES } from '../utils/constants';
import { formatDate } from '../utils/format';

type RecentScreenProps = {
  navigation: NativeStackNavigationProp<any>;
};

export default function RecentScreen({ navigation }: RecentScreenProps) {
  const { recentLookups, loadRecent } = useStore();

  useEffect(() => {
    loadRecent();
  }, []);

  if (recentLookups.length === 0) {
    return (
      <View style={styles.emptyContainer}>
        <Text style={styles.emptyText}>No recent verifications.</Text>
      </View>
    );
  }

  return (
    <FlatList
      data={recentLookups}
      keyExtractor={item => item.id}
      renderItem={({ item }) => (
        <TouchableOpacity
          onPress={() => navigation.navigate('Result', { lookup: item })}
        >
          <Card>
            <StatusBadge status={item.greenbook.status} />
            <Text style={styles.title}>
              {item.greenbook.title || item.normalizedQuery}
            </Text>
            <Text style={styles.date}>{formatDate(item.createdAt)}</Text>
          </Card>
        </TouchableOpacity>
      )}
      contentContainerStyle={styles.list}
      style={styles.container}
    />
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  list: {
    padding: SPACING.md,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyText: {
    fontSize: FONT_SIZES.md,
    color: COLORS.textSecondary,
  },
  title: {
    fontSize: FONT_SIZES.md,
    fontWeight: '600',
    color: COLORS.textPrimary,
    marginVertical: SPACING.sm,
  },
  date: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.textSecondary,
  },
});
