import { FlatList, Text, TouchableOpacity, View } from "react-native";
import { useState } from "react";
import { Icons } from '../../utils/icons';
import { SvgProps } from "react-native-svg";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import LinearGradient from "react-native-linear-gradient";
import { LessonCard } from "../../shared/components";
import { Lesson, getLessons } from "./../../types";
import { get } from "react-native/Libraries/TurboModule/TurboModuleRegistry";

interface LessonScreenProps {
  navigation?: any;
  lesson?: Lesson;
}

export default function LessonScreen(props: LessonScreenProps) {
  const topicIconMap: { [key in Lesson['topic']]: React.FC<SvgProps> } = {
    'basics': Icons.basicLesson,
    'food': Icons.foodLesson,
    'travel': Icons.travelLesson,
    'family': Icons.familyLesson,
  };

  const [lessonList, setLessonList] = useState<Lesson[]>(getLessons());
  const insets = useSafeAreaInsets();

  const renderListItem = (index: number, item: Lesson) => {
    return (
      <LessonCard
        key={index}
        lesson={
          {
            topic: item.topic,
            name: item.name,
            icon: topicIconMap[item.topic] || Icons.basicLesson,
            status: item.status
          }
        }
        onPress={() => {
          props?.navigation?.navigate('LessonDetail', { lesson: item })
        }} />
    )
  }

  return (
    <View style={{ flex: 1, paddingTop: insets.top }}>
      <FlatList
        data={lessonList}
        style={{ height: '100%' }}
        contentContainerStyle={{ rowGap: 8, margin: 0, paddingTop: 16 }}
        keyExtractor={(item, index) => index?.toString()}
        renderItem={({ index, item }) => renderListItem(index, item)}
        onEndReached={() => { }}
        showsVerticalScrollIndicator={true}
      />
      <LinearGradient
        colors={['#00ddff01', '#005ab36b']}
        style={{
          position: 'absolute',
          alignSelf: 'center',
          bottom: 0,
          alignContent: 'center',
          alignItems: 'center',
          width: '100%',
          height: 100,
        }}
      />
    </View>
  );
}
