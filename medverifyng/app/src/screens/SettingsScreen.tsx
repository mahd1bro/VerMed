import React from 'react';
import { View, Text, StyleSheet, ScrollView, Linking } from 'react-native';
import Button from '../components/Button';
import Card from '../components/Card';
import { useStore } from '../state/store';
import { clearCache } from '../services/cache';
import { COLORS, SPACING, FONT_SIZES } from '../utils/constants';

export default function SettingsScreen() {
  const clearRecent = useStore(state => state.clearRecent);

  const handleClearCache = async () => {
    await clearCache();
    clearRecent();
    alert('Cache cleared successfully.');
  };

  const openPrivacy = () => {
    // Link to privacy policy or docs
    Linking.openURL('https://medverifyng.example/privacy');
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Card>
        <Text style={styles.title}>About MedVerifyNG</Text>
        <Text style={styles.body}>
          Version 1.0.0{'\n\n'}
          MedVerifyNG helps Nigerian civilians and healthcare workers verify medicine authenticity through NAFDAC Greenbook, MAS, and barcode scanning.{'\n\n'}
          This app does not store personal information or SMS content. All verifications link to authoritative NAFDAC sources.
        </Text>
      </Card>

      <Card>
        <Text style={styles.title}>Privacy & Data</Text>
        <Text style={styles.body}>
          We do not collect or store personal identifiable information. Images scanned are processed on-device. Verification history is stored locally on your device only.
        </Text>
        <Button
          title="View Privacy Policy"
          onPress={openPrivacy}
          variant="outline"
          style={styles.button}
        />
      </Card>

      <Card>
        <Text style={styles.title}>Cache Management</Text>
        <Button
          title="Clear All Cache"
          onPress={handleClearCache}
          variant="outline"
          style={styles.button}
        />
      </Card>

      <Text style={styles.footer}>
        For support or feedback, contact: support@medverifyng.example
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
    color: COLORS.primary,
    marginBottom: SPACING.sm,
  },
  body: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.textPrimary,
    lineHeight: 20,
  },
  button: {
    marginTop: SPACING.md,
  },
  footer: {
    fontSize: FONT_SIZES.xs,
    color: COLORS.textSecondary,
    textAlign: 'center',
    marginTop: SPACING.xl,
  },
});
