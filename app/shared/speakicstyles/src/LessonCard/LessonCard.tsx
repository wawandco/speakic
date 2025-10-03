import React from 'react';
import ChevronRightIcon from './chevron-right.svg';
import StatusBadge from '../StatusBadge/StatusBadge';
import { Text, TouchableOpacity, View, StyleSheet } from 'react-native';
import { SvgProps } from 'react-native-svg';

interface LessonCardProps {
  lesson: {
    topic: string;
    name: string;
    icon: React.FC<SvgProps>;
    status: 'completed' | 'in-progress' | 'not-started';
  };
  onPress: () => void;
}

const LessonCard = (props: LessonCardProps) => {
  const { lesson, onPress } = props;

  const statusColorMap: { [key in 'completed' | 'in-progress' | 'not-started']: string } = {
    'completed': '#4caf50',
    'in-progress': '#ff9800',
    'not-started': '#a70000',
  };

  const statusColor = statusColorMap[lesson.status] || '#00ddff';

  return (
    <TouchableOpacity style={styles.card} onPress={onPress}>
      <View style={styles.cardWrapper}>
        <lesson.icon fill={statusColor} stroke={statusColor + '20'} width={32} height={32} />
        <View style={styles.textContainerWrapper}>
          <Text style={styles.title}>{lesson.name}</Text>
          <Text style={styles.subtitle}>{lesson.topic}</Text>
        </View>
        <View style={styles.badgeIconWrapper}>
          <StatusBadge status={lesson.status} />
          <ChevronRightIcon width={14} height={14} fill={'#7e7e7eff'} />
        </View>
      </View>
    </TouchableOpacity>
  );
};

export default LessonCard;

const styles = StyleSheet.create({
  card: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    marginHorizontal: 16,
    backgroundColor: '#ffffff',
    borderRadius: 8,
  },
  cardWrapper: {
    justifyContent: 'flex-start',
    alignItems: 'center',
    flexDirection: 'row',
    gap: 20
  },
  textContainerWrapper: {},
  title: {
    fontSize: 18,
    color: '#00000090',
    textTransform: 'capitalize',
    fontWeight: '600',
  },
  subtitle: {
    fontSize: 14,
    color: '#7e7e7eff',
    fontWeight: '600',
    textTransform: 'capitalize',
  },
  badgeIconWrapper: {
    flex: 1,
    flexDirection: 'row',
    alignContent: 'center',
    justifyContent: 'flex-end',
    alignItems: 'center',
    gap: 12,
  }
});