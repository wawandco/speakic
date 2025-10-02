import { NavigationContainer } from "@react-navigation/native"
import { createStackNavigator } from '@react-navigation/stack';
import { Constants } from "../utils/constants"
import HomeNavigatorTab from "./HomeNavigatorTab"
import LessonDetailScreen from "../screens/LessonDetailScreen"
import LessonScreen from "../screens/LessonScreen"

const Stack = createStackNavigator();

export const AppNavigation = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName={Constants.HomeNavigator.Home.name}>
        <Stack.Screen name={Constants.HomeNavigator.Home.name} component={HomeNavigatorTab} options={{ headerShown: false }} />
        <Stack.Screen name={Constants.HomeNavigator.Lesson.name} component={LessonScreen} />
        <Stack.Screen name={Constants.HomeNavigator.LessonDetail.name} component={LessonDetailScreen} options={{ headerShown: false }} />
      </Stack.Navigator>
    </NavigationContainer>
  )

}