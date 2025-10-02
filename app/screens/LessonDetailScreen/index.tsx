import { FlatList, ImageBackground, StyleSheet, Text, View } from "react-native";
import React, { useState } from "react";
import LinearGradient from "react-native-linear-gradient";
import { Backgrounds, Icons } from '../../utils/icons';
import { Lesson } from "../LessonScreen";
import * as Progress from 'react-native-progress';
import { Dropdown } from "react-native-element-dropdown";

interface LessonDetailScreenProps {
  Lesson?: Lesson
  route?: any;
}

export default function LessonDetailScreen(props: LessonDetailScreenProps) {
  const lesson = props?.route?.params?.lesson
  const title = lesson?.topic
  const units = lesson?.units ?? [];

  const statusOptions = [
    { label: "All", value: null },
    { label: "Completed", value: "completed" },
    { label: "Incomplete", value: "incomplete" },
    { label: "In Progress", value: "in-progress" },
  ]

  const [status, setStatus] = useState<string | null>(null);

  const filterUnits = (
    units: typeof units,
    nameFilter: string,
    difficultyFilter: string | null,
    statusFilter: string | null
  ) => {
    return units.filter((unit) => {
      const matchesName =
        !nameFilter || unit.name.toLowerCase().includes(nameFilter.toLowerCase());

      const matchesDifficulty =
        !difficultyFilter || unit.difficulty === difficultyFilter;

      const completedCount = unit.items.filter((i) => i.completed).length;
      const allCompleted = completedCount === unit.items.length;
      const someCompleted = completedCount > 0 && !allCompleted;

      let matchesStatus = true;
      if (statusFilter === "completed") matchesStatus = allCompleted;
      if (statusFilter === "incomplete") matchesStatus = !allCompleted;
      if (statusFilter === "in-progress") matchesStatus = someCompleted;

      return matchesName && matchesDifficulty && matchesStatus;
    });
  };

  const filtered = filterUnits(units, '', '', status);

  const imageMap: { [key: string]: any } = {
    "basics": Backgrounds.basics,
    "food": Backgrounds.food,
    "travel": Backgrounds.travel,
    "family": Backgrounds.family,
  };

  const statusColorMap: { [key in Lesson['status']]: string } = {
    'completed': '#4caf50',
    'in-progress': '#ff9800',
    'not-started': '#a70000ff',
  };

  let statusKey: keyof typeof statusColorMap = (lesson.status ?? 'not-started') as keyof typeof statusColorMap;
  let statusColor = statusColorMap[statusKey] || '#00ddff';

  const renderItem = (item: any, index: number) => {
    const getProgress = (unit: typeof units[number]) => {
      const total = unit.items.length;
      const completed = unit.items.filter(item => item.completed).length;
      return completed / total; // value between 0 and 1
    };

    const getProgressColor = (progress: number) => {
      const percentage = progress * 100;

      if (percentage <= 10) return "#a70000ff";
      if (percentage <= 30) return "#ff9800";
      if (percentage <= 50) return "#4da6ff";
      if (percentage < 100) return "#0059b3";
      return "#4caf50";
    };

    const progress = getProgress(item);
    const progressColor = getProgressColor(progress);

    return (
      <View
        key={index}
        style={{
          flexDirection: 'column',
          marginHorizontal: 16,
          paddingVertical: 18,
          paddingHorizontal: 18,
          backgroundColor: '#ffffff',
          borderRadius: 8,
          gap: 12,
        }}
      >

        <View style={{ flexDirection: 'row' }}>
          <Text style={{ fontSize: 18, color: 'black', fontWeight: 600 }}>{'Unit ' + (index + 1) + ' - '}</Text>
          <Text style={{ fontSize: 18, color: 'black', fontWeight: 400 }}>{item.name}</Text>
        </View>

        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignContent: 'center', alignItems: 'center' }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, flex: 1 }}>
            <Text style={{ fontSize: 16, color: '#646464ff', fontWeight: 600, textTransform: 'capitalize' }}>{'Level: ' + item.difficulty}</Text>
            <Icons.book width={16} height={16} fill={'#646464ff'} />
            <Text style={{ fontSize: 14, color: '#646464ff', fontWeight: 400 }}>{item.items.length}</Text>
          </View>
          <View style={{ flexDirection: 'row', gap: 4, alignItems: 'center', justifyContent: 'flex-end' }}>
            <Text style={{ fontSize: 12, color: progressColor, fontWeight: 800 }}>
              {Math.round(progress * 100)}%
            </Text>
            <Progress.Bar
              progress={progress}
              width={120}
              height={10}
              color={progressColor}
              unfilledColor="#ddd"
              borderWidth={0}
              style={{ borderRadius: 5, height: 10 }}
            />
          </View>
        </View>
      </View>
    )
  }

  return (
    <View style={{ flex: 1 }}>
      <ImageBackground
        source={imageMap[lesson.topic] || Backgrounds.basics}
        style={styles.image}
        resizeMode="cover"
      >

        <LinearGradient
          colors={["transparent", statusColor]} // top → bottom
          style={StyleSheet.absoluteFillObject}
        />

        <View style={styles.content}>
          <Text
            style={{
              fontSize: 32,
              fontWeight: "bold",
              color: "#ffffffff",
              textShadowColor: "#000000",
              textShadowOffset: { width: 2, height: 2 },
              textShadowRadius: 2,
            }}

          >{title}</Text>
        </View>
      </ImageBackground>

      <View style={{ height: 40, paddingHorizontal: 12, paddingBottom: 0, marginTop: 20, gap: 8, alignItems: 'flex-end', justifyContent: 'center' }}>
        <Dropdown
          style={styles.dropdown}
          data={statusOptions}
          labelField="label"
          valueField="value"
          placeholder="Select status"
          value={status}
          selectedTextStyle={{ fontSize: 14, color: 'black', fontWeight: 600 }}
          itemTextStyle={{ fontSize: 14, color: 'black', fontWeight: 600 }}
          placeholderStyle={{ fontSize: 14, color: 'black', fontWeight: 600 }}
          iconStyle={{ tintColor: 'black' }}
          onChange={(item) => setStatus(item.value)}
        />
      </View>

      <FlatList
        contentContainerStyle={{ gap: 12 }}
        data={filtered}
        renderItem={({ item, index }) => renderItem(item, index)}
      />
    </View>
  );
}


const styles = StyleSheet.create({
  image: {
    height: 200,
  },
  content: {
    padding: 20,
    height: '100%',
    justifyContent: 'flex-end',
  },
  dropdown: {
    borderColor: "gray",
    width: 150,
    paddingHorizontal: 8,
  },
});