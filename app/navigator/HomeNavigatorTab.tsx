import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Constants } from "../utils/constants";
import { Icons } from '../utils/icons';
import ThirdPartyScreen from "../screens/ThirdPartyPackageScreen/index";
import CustomScreen from "../screens/CustomPackageScreen/index";
import LessonScreen from "../screens/LessonScreen";

const Tab = createBottomTabNavigator();

export default function TabNavigator() {
  const tabThirdPartyConstant = Constants.HomeNavigator.ThirdParty
  const tabCustomConstant = Constants.HomeNavigator.Custom
  const tabLessonConstant = Constants.HomeNavigator.Lesson

  function getTabBarIcon(route: any, size: number, color: string) {
    switch (route.name) {
      case tabCustomConstant.name:
        return <Icons.customTab width={size} height={size} fill={color} />
      case tabThirdPartyConstant.name:
        return <Icons.thirdPartyTab width={size} height={size} fill={color} />
      case tabLessonConstant.name:
        return <Icons.lessonTab width={size} height={size} fill={color} />
      default:
        return null;
    }
  }

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: true,
        tabBarLabelStyle: { fontSize: 14 },
        /// IF TITLE DEFINED, NAME FROM Tab.Screen IS NOT SHOWN IN HEADER
        // title: "",
        tabBarIcon: ({ focused, color, size }) =>
          getTabBarIcon(route, size, color)
      })}
    >
      <Tab.Screen
        name={tabThirdPartyConstant.name}
        component={ThirdPartyScreen}
        options={{ tabBarLabel: tabThirdPartyConstant.label }}
      />
      <Tab.Screen
        name={tabCustomConstant.name}
        component={CustomScreen}
        options={{ tabBarLabel: tabCustomConstant.label }}
      />
      <Tab.Screen
        name={tabLessonConstant.name}
        component={LessonScreen}
        options={{ tabBarLabel: tabLessonConstant.label }}
      />
    </Tab.Navigator>
  );
}
