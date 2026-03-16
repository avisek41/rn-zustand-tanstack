import React from 'react';
import { StyleSheet, Text, TextStyle, View, ViewStyle } from 'react-native';

type ChipProps = {
  label: string;
  containerStyle?: ViewStyle;
  textStyle?: TextStyle;
  testID?: string;
};

const Chip = ({ label, containerStyle, textStyle, testID }: ChipProps) => {
  return (
    <View style={[styles.chip, containerStyle]} testID={testID}>
      <Text style={[styles.chipText, textStyle]}>{label}</Text>
    </View>
  );
};

export default Chip;

const styles = StyleSheet.create({
  chip: {
    backgroundColor: '#eef4ff',
    borderColor: '#c7d7fe',
    borderWidth: 1,
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 6,
  },
  chipText: {
    fontSize: 12,
    color: '#1d4ed8',
    fontWeight: '600',
  },
});
