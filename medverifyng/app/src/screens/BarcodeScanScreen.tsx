import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, Alert } from 'react-native';
import { Camera, CameraView } from 'expo-camera';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { processBarcodeScan, resetScanState } from '../services/barcode';
import { verifyProduct } from '../services/api';
import { useStore } from '../state/store';
import Button from '../components/Button';
import { COLORS, SPACING, FONT_SIZES } from '../utils/constants';

type BarcodeScanScreenProps = {
  navigation: NativeStackNavigationProp<any>;
};

export default function BarcodeScanScreen({
  navigation,
}: BarcodeScanScreenProps) {
  const [hasPermission, setHasPermission] = useState<boolean | null>(null);
  const [scanning, setScanning] = useState(true);
  const addLookup = useStore(state => state.addLookup);

  useEffect(() => {
    (async () => {
      const { status } = await Camera.requestCameraPermissionsAsync();
      setHasPermission(status === 'granted');
    })();

    return () => {
      resetScanState();
    };
  }, []);

  const handleBarCodeScanned = async ({ data }: { data: string }) => {
    if (!scanning) return;

    const result = processBarcodeScan(data);
    if (!result.valid) {
      return;
    }

    setScanning(false);

    try {
      const lookup = await verifyProduct({ barcode: result.code });
      addLookup(lookup);
      navigation.replace('Result', { lookup });
    } catch (error: any) {
      Alert.alert('Verification Error', error.message || 'Failed to verify product.', [
        { text: 'Try Again', onPress: () => setScanning(true) },
        { text: 'Cancel', onPress: () => navigation.goBack() },
      ]);
    }
  };

  if (hasPermission === null) {
    return (
      <View style={styles.container}>
        <Text>Requesting camera permission...</Text>
      </View>
    );
  }

  if (hasPermission === false) {
    return (
      <View style={styles.container}>
        <Text style={styles.errorText}>
          Camera permission denied. Please enable it in settings.
        </Text>
        <Button title="Go Back" onPress={() => navigation.goBack()} />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <CameraView
        style={styles.camera}
        onBarcodeScanned={scanning ? handleBarCodeScanned : undefined}
        barcodeScannerSettings={{
          barcodeTypes: ['qr', 'ean13', 'ean8', 'code128'],
        }}
      />
      <View style={styles.overlay}>
        <Text style={styles.instructionText}>
          Position barcode or QR code within the frame
        </Text>
        <Button
          title="Cancel"
          onPress={() => navigation.goBack()}
          variant="outline"
          style={styles.cancelButton}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    justifyContent: 'center',
    alignItems: 'center',
  },
  camera: {
    flex: 1,
    width: '100%',
  },
  overlay: {
    position: 'absolute',
    bottom: SPACING.xl,
    left: SPACING.md,
    right: SPACING.md,
    alignItems: 'center',
  },
  instructionText: {
    fontSize: FONT_SIZES.md,
    color: COLORS.surface,
    backgroundColor: 'rgba(0,0,0,0.7)',
    padding: SPACING.md,
    borderRadius: 8,
    textAlign: 'center',
    marginBottom: SPACING.md,
  },
  cancelButton: {
    backgroundColor: COLORS.surface,
  },
  errorText: {
    fontSize: FONT_SIZES.md,
    color: COLORS.error,
    textAlign: 'center',
    marginBottom: SPACING.lg,
  },
});
