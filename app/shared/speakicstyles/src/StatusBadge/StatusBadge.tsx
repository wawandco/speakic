import React from 'react';
import { Text, View, StyleSheet } from 'react-native';

const StatusBadge = ({ status }: { status: 'completed' | 'in-progress' | 'not-started' }) => {
  const colorMap = {
    completed: '#4caf50',
    'in-progress': '#ff9800',
    'not-started': '#a70000',
  };

  return (
    <View style={[styles.badge, { backgroundColor: colorMap[status] }]}>
      <Text style={styles.text}>{status.replace('-', ' ')}</Text>
    </View>
  );
};

export default StatusBadge;

const styles = StyleSheet.create({
  badge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 14
  },
  text: {
    fontSize: 12,
    color: 'white',
    fontWeight: '600',
    textTransform: 'capitalize',
  },
});
