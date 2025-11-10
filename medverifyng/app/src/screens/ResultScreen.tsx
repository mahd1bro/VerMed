import React from 'react';
import { View, Text, StyleSheet, ScrollView, Linking, Alert } from 'react-native';
import { RouteProp } from '@react-navigation/native';
import { ProductLookup } from '../types';
import Button from '../components/Button';
import Card from '../components/Card';
import StatusBadge from '../components/StatusBadge';
import { COLORS, SPACING, FONT_SIZES, GREENBOOK_URL } from '../utils/constants';
import { formatDate } from '../utils/format';

type ResultScreenProps = {
  route: RouteProp<{ params: { lookup: ProductLookup } }, 'params'>;
};

export default function ResultScreen({ route }: ResultScreenProps) {
  const { lookup } = route.params;
  const { greenbook, alerts } = lookup;

  const openGreenbook = () => {
    const url = greenbook.link || GREENBOOK_URL;
    Linking.openURL(url).catch(() => {
      Alert.alert('Error', 'Could not open NAFDAC Greenbook.');
    });
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Card>
        <StatusBadge status={greenbook.status} />

        <Text style={styles.title}>
          {greenbook.title || lookup.normalizedQuery}
        </Text>

        {greenbook.regNo && (
          <Text style={styles.detail}>Reg No: {greenbook.regNo}</Text>
        )}

        <Text style={styles.detail}>
          Last Checked: {formatDate(greenbook.lastChecked)}
        </Text>

        <View style={styles.divider} />

        {greenbook.status === 'registered' && (
          <Text style={styles.message}>
            ✅ This product is registered with NAFDAC. Verify details in Greenbook for full confidence.
          </Text>
        )}

        {greenbook.status === 'not_found' && (
          <Text style={styles.message}>
            ⚠️ Product not found in the registry. Do not use. Report to NAFDAC.
          </Text>
        )}

        {greenbook.status === 'error' && (
          <Text style={styles.message}>
            ❌ Verification error. Please try again or contact NAFDAC.
          </Text>
        )}
      </Card>

      {alerts && alerts.length > 0 && (
        <Card>
          <Text style={styles.alertTitle}>⚠️ Alerts</Text>
          {alerts.map((alert, idx) => (
            <View key={idx} style={styles.alert}>
              <Text style={styles.alertText}>{alert.title}</Text>
              <Text style={styles.alertDesc}>{alert.description}</Text>
            </View>
          ))}
        </Card>
      )}

      <Button
        title="Open in NAFDAC Greenbook"
        onPress={openGreenbook}
        variant="primary"
        style={styles.button}
        accessibilityLabel="Open product details in NAFDAC Greenbook"
      />

      <Text style={styles.disclaimer}>
        Always confirm with NAFDAC Greenbook or MAS for authoritative verification.
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  content: {
    padding: SPACING.md,
  },
  title: {
    fontSize: FONT_SIZES.lg,
    fontWeight: 'bold',
    color: COLORS.textPrimary,
    marginVertical: SPACING.md,
  },
  detail: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.textSecondary,
    marginVertical: SPACING.xs,
  },
  divider: {
    height: 1,
    backgroundColor: COLORS.border,
    marginVertical: SPACING.md,
  },
  message: {
    fontSize: FONT_SIZES.md,
    color: COLORS.textPrimary,
    lineHeight: 22,
  },
  alertTitle: {
    fontSize: FONT_SIZES.md,
    fontWeight: '600',
    color: COLORS.warning,
    marginBottom: SPACING.sm,
  },
  alert: {
    marginBottom: SPACING.sm,
  },
  alertText: {
    fontSize: FONT_SIZES.sm,
    fontWeight: '600',
    color: COLORS.textPrimary,
  },
  alertDesc: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.textSecondary,
  },
  button: {
    marginTop: SPACING.md,
  },
  disclaimer: {
    fontSize: FONT_SIZES.xs,
    color: COLORS.textSecondary,
    textAlign: 'center',
    marginTop: SPACING.lg,
  },
});
