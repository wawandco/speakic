import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
const ProgressBar = ({ progress, color }) => {
    return (<View style={styles.container}>
      <Text style={[styles.label, { color: color }]}>{Math.round(progress * 100)}%</Text>
      <View style={styles.progressBackground}>
        <View style={[styles.progress, { flex: progress }, { backgroundColor: color }]}/>
        <View style={{ flex: 1 - progress }}/>
      </View>
    </View>);
};
export default ProgressBar;
const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        borderRadius: 5,
        width: 120,
        gap: 4,
    },
    progressBackground: {
        flex: 1,
        height: 8,
        borderRadius: 4,
        backgroundColor: '#eee',
        flexDirection: 'row',
        marginRight: 8,
    },
    progress: { backgroundColor: '#4caf50', borderRadius: 4 },
    label: { fontSize: 12, color: '#4caf50', fontWeight: '800' },
});
