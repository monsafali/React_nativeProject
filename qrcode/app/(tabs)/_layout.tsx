import { Stack, Tabs } from "expo-router";
import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import { StatusBar } from "expo-status-bar";


export default function TabLayout() {
  return (
    <>
      <StatusBar style="dark"/>
        <Tabs>
          <Tabs.Screen
            name="index"
            options={{
              headerShown: false,
              tabBarIcon: ({ focused }) => (
                <MaterialCommunityIcons
                  name="qrcode-scan"
                  size={24}
                  color={focused ? "black" : "gray"}
                />
              ),
            }}
          />
          <Tabs.Screen
            name="generator"
            options={{
              headerShown: false,
              tabBarIcon: ({ focused }) => (
                <MaterialCommunityIcons
                  name="qrcode-plus"
                  size={24}
                  color={focused ? "black" : "gray"}
                />
              ),
            }}
          />
        </Tabs>
   
    </>
  );
}
