import { FlatList, Text, TouchableOpacity, View } from "react-native";
import { useState } from "react";
import { Icons } from '../../utils/icons';
import { SvgProps } from "react-native-svg";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import LinearGradient from "react-native-linear-gradient";

export interface Lesson {
  name: string;
  topic: string;
  status: 'completed' | 'in-progress' | 'not-started';
  units: Units[];
}

export interface Units {
  name: string,
  difficulty: 'hard' | 'medium' | 'easy',
  items: { name: string, completed: boolean }[]
}

interface LessonScreenProps {
  navigation?: any;
  lesson?: Lesson;
}

export const lessons: Lesson[] = [
  {
    name: "Lesson 1",
    topic: "Basics of English",
    status: "completed",
    units: [
      {
        name: "Alphabet",
        difficulty: "easy",
        items: [
          { name: "A to Z overview", completed: true },
          { name: "Vowels", completed: true },
          { name: "Consonants", completed: true },
        ],
      },
      {
        name: "Greetings",
        difficulty: "easy",
        items: [
          { name: "Hello and Goodbye", completed: true },
          { name: "How are you?", completed: true },
          { name: "Introducing yourself", completed: true },
        ],
      },
    ],
  },
  {
    name: "Lesson 2",
    topic: "Daily Conversations",
    status: "in-progress",
    units: [
      {
        name: "Shopping",
        difficulty: "medium",
        items: [
          { name: "Asking for prices", completed: true },
          { name: "Paying at the counter", completed: false },
          { name: "Requesting help", completed: false },
        ],
      },
      {
        name: "Restaurants",
        difficulty: "medium",
        items: [
          { name: "Ordering food", completed: true },
          { name: "Asking for the bill", completed: false },
          { name: "Special requests", completed: false },
        ],
      },
    ],
  },
  {
    name: "Lesson 3",
    topic: "Travel and Directions",
    status: "not-started",
    units: [
      {
        name: "Airports",
        difficulty: "hard",
        items: [
          { name: "Checking in", completed: false },
          { name: "Boarding announcements", completed: false },
          { name: "Customs and immigration", completed: false },
        ],
      },
      {
        name: "Directions",
        difficulty: "hard",
        items: [
          { name: "Asking for directions", completed: false },
          { name: "Reading a map", completed: false },
          { name: "Public transport", completed: false },
        ],
      },
    ],
  },
  {
    name: "Lesson 4",
    topic: "food",
    status: "in-progress",
    units: [
      {
        name: "Meals",
        difficulty: "easy",
        items: [
          { name: "Breakfast vocabulary", completed: true },
          { name: "Lunch and dinner", completed: false },
          { name: "Snacks", completed: false },
        ],
      },
      {
        name: "Dining Out",
        difficulty: "medium",
        items: [
          { name: "Restaurant phrases", completed: false },
          { name: "Making reservations", completed: false },
          { name: "Allergies and dietary needs", completed: false },
        ],
      },
    ],
  },
  {
    name: "Lesson 5",
    topic: "family",
    status: "completed",
    units: [
      {
        name: "Family Members",
        difficulty: "easy",
        items: [
          { name: "Parents and siblings", completed: true },
          { name: "Extended family", completed: true },
          { name: "In-laws", completed: true },
        ],
      },
      {
        name: "Family Life",
        difficulty: "medium",
        items: [
          { name: "Daily routines", completed: true },
          { name: "Celebrations", completed: true },
          { name: "Traditions", completed: true },
        ],
      },
    ],
  },
  {
    name: "Lesson 6",
    topic: "travel",
    status: "in-progress",
    units: [
      {
        name: "Accommodation",
        difficulty: "medium",
        items: [
          { name: "Booking a hotel", completed: true },
          { name: "Checking out", completed: false },
          { name: "Asking for amenities", completed: false },
        ],
      },
      {
        name: "Transport",
        difficulty: "hard",
        items: [
          { name: "Taking a taxi", completed: false },
          { name: "Using the subway", completed: false },
          { name: "Buying tickets", completed: false },
        ],
      },
    ],
  },
];


export default function LessonScreen(props: LessonScreenProps) {

  const statusColorMap: { [key in Lesson['status']]: string } = {
    'completed': '#4caf50',
    'in-progress': '#ff9800',
    'not-started': '#a70000',
  };

  const topicIconMap: { [key in Lesson['topic']]: React.FC<SvgProps> } = {
    'basics': Icons.basicLesson,
    'food': Icons.foodLesson,
    'travel': Icons.travelLesson,
    'family': Icons.familyLesson,
  };

  const [lessonList, setLessonList] = useState<Lesson[]>(lessons);
  const insets = useSafeAreaInsets();

  const renderListItem = (index: number, item: Lesson) => {
    let statusColor = statusColorMap[item.status] || '#00ddff';
    let TopicIcon = topicIconMap[item.topic] || Icons.basicLesson;

    return (
      <TouchableOpacity
        key={index}
        style={{
          paddingHorizontal: 16,
          paddingVertical: 12,
          marginHorizontal: 16,
          backgroundColor: '#ffffff',
          borderRadius: 8,
        }}
        onPress={() => { props?.navigation?.navigate('LessonDetail', { lesson: item }) }}>
        <View style={{
          justifyContent: 'flex-start',
          alignItems: 'center',
          flexDirection: 'row',
          gap: 20
        }}>
          <TopicIcon width={32} height={32} fill={statusColor} stroke={statusColor + '20'} />
          <View>
            <Text style={{
              fontSize: 18,
              color: '#00000090',
              textTransform: 'capitalize',
              fontWeight: '600',
            }}>
              {item.name}
            </Text>
            <Text style={{
              fontSize: 14,
              color: '#7e7e7eff',
              fontWeight: '600',
              textTransform: 'capitalize',
            }}>
              {item.topic}
            </Text>
          </View>
          <View style={{
            flex: 1,
            flexDirection: 'row',
            alignContent: 'center',
            justifyContent: 'flex-end',
            alignItems: 'center',
            gap: 12,
          }}>
            <View style={{
              justifyContent: 'center',
              alignItems: 'center',
              flexDirection: 'row',
              gap: 8,
              backgroundColor: statusColor,
              paddingHorizontal: 10,
              paddingVertical: 4,
              borderRadius: 14,
            }}>
              <Text style={{
                fontSize: 12,
                color: 'white',
                fontWeight: '600',
                textTransform: 'capitalize',
              }}>
                {item.status.replace('-', ' ')}
              </Text>
            </View>
            <Icons.chevronRight width={14} height={14} fill={'#7e7e7eff'} />
          </View>
        </View>
      </TouchableOpacity>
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
