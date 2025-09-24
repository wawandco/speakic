import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { NavigationContainer } from "@react-navigation/native";
import ThirdPartyScreen from "../screens/ThirdPartyPackageScreen/index";
import CustomScreen from "../screens/CustomPackageScreen/index";
/// import Icon from 'react-native-vector-icons/Ionicons'
import { Icons } from '../utils/icons';

const Tab = createBottomTabNavigator();

export default function TabNavigator() {

  const tabThirdPartyConstant = constants.HomeNavigator.TabThirdParty
  const tabCustomConstant = constants.HomeNavigator.TabCustom

  function getTabBarIcon(route: any, size: number, color: string) {
    switch (route.name) {
      case tabCustomConstant.name:
        return <Icons.customTab width={size} height={size} fill={color} />
      case tabThirdPartyConstant.name:
        return <Icons.thirdPartyTab width={size} height={size} fill={color} />
      default:
        return null;
    }
  }

  return (
    <NavigationContainer>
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
      </Tab.Navigator>
    </NavigationContainer >
  );
}

export const constants = {
  HomeNavigator: {
    TabThirdParty: {
      name: "Third-party Implementation",
      label: "Third-party",
    },
    TabCustom: {
      name: "Custom Implementation",
      label: "Custom",
    },
  },
}
