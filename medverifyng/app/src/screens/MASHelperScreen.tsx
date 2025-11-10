import React from 'react';
import { View, Text, StyleSheet, ScrollView, Linking } from 'react-native';
import Button from '../components/Button';
import Card from '../components/Card';
import { COLORS, SPACING, FONT_SIZES, MAS_INFO_URL, NAFDAC_HOTLINE } from '../utils/constants';

export default function MASHelperScreen() {
  const openMASInfo = () => {
    Linking.openURL(MAS_INFO_URL);
  };

  const sendSMS = () => {
    // Placeholder: User should manually scratch and send SMS
    // We cannot prefill content, only the recipient
    Linking.openURL(`sms:38353`);
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Card>
        <Text style={styles.title}>Mobile Authentication Service (MAS)</Text>
        <Text style={styles.body}>
          MAS helps you verify medicine authenticity via SMS using a scratch code on the product packaging.
        </Text>
      </Card>

      <Card>
        <Text style={styles.stepTitle}>How to Use MAS:</Text>
        <Text style={styles.step}>
          1. Look for the scratch panel on your medicine packaging.
        </Text>
        <Text style={styles.step}>
          2. Gently scratch off the panel to reveal a unique code.
        </Text>
        <Text style={styles.step}>
          3. Send the code via SMS to the short code printed on the pack (usually 38353).
        </Text>
        <Text style={styles.step}>
          4. You will receive an SMS reply with verification details.
        </Text>
      </Card>

      <Card>
        <Text style={styles.stepTitle}>Understanding the Reply:</Text>
        <Text style={styles.step}>
          ✅ <Text style={styles.bold}>Success:</Text> Reply includes product name, NAFDAC reg. no., batch, expiry, and helpline.
        </Text>
        <Text style={styles.step}>
          ⚠️ <Text style={styles.bold}>Invalid/Error:</Text> Code may be fake or already used. Do not use the product. Report immediately.
        </Text>
      </Card>

      <Button
        title="Send SMS (opens messaging app)"
        onPress={sendSMS}
        variant="primary"
        style={styles.button}
        accessibilityLabel="Open SMS app to send MAS verification code"
      />

      <Button
        title="Learn More About MAS"
        onPress={openMASInfo}
        variant="outline"
        style={styles.button}
        accessibilityLabel="Open NAFDAC MAS information page"
      />

      <Text style={styles.footer}>
        For assistance, call NAFDAC hotline: {NAFDAC_HOTLINE}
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
    fontSize: FONT_SIZES.md,
    color: COLORS.textPrimary,
    lineHeight: 22,
  },
  stepTitle: {
    fontSize: FONT_SIZES.md,
    fontWeight: '600',
    color: COLORS.textPrimary,
    marginBottom: SPACING.sm,
  },
  step: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.textPrimary,
    lineHeight: 20,
    marginBottom: SPACING.sm,
  },
  bold: {
    fontWeight: '600',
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
