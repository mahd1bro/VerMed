import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { COLORS, SPACING, FONT_SIZES } from '../utils/constants';

export default function SafetyDisclaimer() {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>
        ⚠️ Visual screening only. Always confirm via NAFDAC Greenbook or MAS for authoritative verification.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: COLORS.warning + '20',
    padding: SPACING.md,
    borderRadius: 8,
    marginVertical: SPACING.md,
  },
  text: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.textPrimary,
    textAlign: 'center',
  },
});
