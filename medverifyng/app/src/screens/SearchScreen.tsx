import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { searchProducts, verifyProduct } from '../services/api';
import { SearchCandidate } from '../types';
import { useStore } from '../state/store';
import Button from '../components/Button';
import Card from '../components/Card';
import LoadingSpinner from '../components/LoadingSpinner';
import { COLORS, SPACING, FONT_SIZES } from '../utils/constants';

type SearchScreenProps = {
  navigation: NativeStackNavigationProp<any>;
};

export default function SearchScreen({ navigation }: SearchScreenProps) {
  const [query, setQuery] = useState('');
  const [candidates, setCandidates] = useState<SearchCandidate[]>([]);
  const [loading, setLoading] = useState(false);
  const addLookup = useStore(state => state.addLookup);

  const handleSearch = async () => {
    if (!query.trim()) {
      Alert.alert('Input Required', 'Please enter a product name or NAFDAC registration number.');
      return;
    }

    setLoading(true);
    try {
      const results = await searchProducts(query.trim());
      setCandidates(results);
      if (results.length === 0) {
        Alert.alert('No Results', 'No products found. Try a different search term.');
      }
    } catch (error: any) {
      Alert.alert('Search Error', error.message || 'Failed to search. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleSelectCandidate = async (candidate: SearchCandidate) => {
    setLoading(true);
    try {
      const result = await verifyProduct({
        name: candidate.name,
        regNo: candidate.regNo,
      });
      addLookup(result);
      navigation.navigate('Result', { lookup: result });
    } catch (error: any) {
      Alert.alert('Verification Error', error.message || 'Failed to verify product.');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <LoadingSpinner />;
  }

  return (
    <View style={styles.container}>
      <View style={styles.searchBox}>
        <TextInput
          style={styles.input}
          placeholder="Enter product name or reg. number"
          value={query}
          onChangeText={setQuery}
          onSubmitEditing={handleSearch}
          returnKeyType="search"
          accessibilityLabel="Search input"
        />
        <Button title="Search" onPress={handleSearch} />
      </View>

      {candidates.length > 0 && (
        <FlatList
          data={candidates}
          keyExtractor={item => item.id}
          renderItem={({ item }) => (
            <TouchableOpacity onPress={() => handleSelectCandidate(item)}>
              <Card>
                <Text style={styles.candidateName}>{item.name}</Text>
                {item.regNo && (
                  <Text style={styles.candidateRegNo}>Reg: {item.regNo}</Text>
                )}
                {item.manufacturer && (
                  <Text style={styles.candidateMfr}>
                    Manufacturer: {item.manufacturer}
                  </Text>
                )}
              </Card>
            </TouchableOpacity>
          )}
          contentContainerStyle={styles.list}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    padding: SPACING.md,
  },
  searchBox: {
    marginBottom: SPACING.md,
  },
  input: {
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 8,
    padding: SPACING.md,
    fontSize: FONT_SIZES.md,
    marginBottom: SPACING.sm,
  },
  list: {
    paddingBottom: SPACING.lg,
  },
  candidateName: {
    fontSize: FONT_SIZES.md,
    fontWeight: '600',
    color: COLORS.textPrimary,
    marginBottom: SPACING.xs,
  },
  candidateRegNo: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.textSecondary,
  },
  candidateMfr: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.textSecondary,
    marginTop: SPACING.xs,
  },
});
