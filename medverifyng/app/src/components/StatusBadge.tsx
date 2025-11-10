import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { VerificationStatus } from '../types';
import { COLORS, SPACING, FONT_SIZES } from '../utils/constants';

interface StatusBadgeProps {
  status: VerificationStatus;
}

export default function StatusBadge({ status }: StatusBadgeProps) {
  const config = {
    registered: { label: 'Registered', color: COLORS.success },
    not_found: { label: 'Not Found', color: COLORS.warning },
    error: { label: 'Error', color: COLORS.error },
  };

  const { label, color } = config[status];

  return (
    <View style={[styles.badge, { backgroundColor: color }]}>
      <Text style={styles.text}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    borderRadius: 16,
    alignSelf: 'flex-start',
  },
  text: {
    color: COLORS.surface,
    fontSize: FONT_SIZES.sm,
    fontWeight: '600',
  },
});
