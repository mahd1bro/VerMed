import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import Button from '../components/Button';
import SafetyDisclaimer from '../components/SafetyDisclaimer';
import { COLORS, SPACING, FONT_SIZES } from '../utils/constants';

type HomeScreenProps = {
  navigation: NativeStackNavigationProp<any>;
};

export default function HomeScreen({ navigation }: HomeScreenProps) {
  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <Text style={styles.title}>MedVerifyNG</Text>
        <Text style={styles.subtitle}>
          Verify medicine authenticity instantly
        </Text>
      </View>

      <SafetyDisclaimer />

      <View style={styles.actions}>
        <Button
          title="Scan Barcode/QR"
          onPress={() => navigation.navigate('BarcodeScan')}
          variant="primary"
          style={styles.button}
          accessibilityLabel="Scan medicine barcode or QR code"
        />

        <Button
          title="Manual Search"
          onPress={() => navigation.navigate('Search')}
          variant="secondary"
          style={styles.button}
          accessibilityLabel="Search manually by name or registration number"
        />

        <Button
          title="MAS Helper"
          onPress={() => navigation.navigate('MASHelper')}
          variant="outline"
          style={styles.button}
          accessibilityLabel="Open Mobile Authentication Service helper"
        />

        <Button
          title="Recent Lookups"
          onPress={() => navigation.navigate('Recent')}
          variant="outline"
          style={styles.button}
          accessibilityLabel="View recent verification history"
        />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  content: {
    padding: SPACING.lg,
  },
  header: {
    alignItems: 'center',
    marginBottom: SPACING.xl,
  },
  title: {
    fontSize: FONT_SIZES.xxl,
    fontWeight: 'bold',
    color: COLORS.primary,
    marginBottom: SPACING.sm,
  },
  subtitle: {
    fontSize: FONT_SIZES.md,
    color: COLORS.textSecondary,
    textAlign: 'center',
  },
  actions: {
    marginTop: SPACING.lg,
  },
  button: {
    marginBottom: SPACING.md,
  },
});
