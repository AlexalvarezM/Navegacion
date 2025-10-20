import React from "react";

import { NavigationContainer } from "@react-navigation/native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { createStackNavigator } from "@react-navigation/stack";
import FontAwesome5 from '@expo/vector-icons/FontAwesome5';
import AntDesign from '@expo/vector-icons/AntDesign';

import Settings from "./Screens/Settings";
import Home from "./Screens/Home";
import Users from "./Screens/Users";
import AnotherDetailsHome from "./Screens/AnotherDetailsHome";
import DetailHome from "./Screens/DetailHome";

const Tab = createBottomTabNavigator();

const DetailsHomeNavigator = createStackNavigator();

function StackDetailHome(){
  return (
    <DetailsHomeNavigator.Navigator
      initialRouteName="Home">
        <DetailsHomeNavigator.Screen
          name="Home"
          component={Home}>
        </DetailsHomeNavigator.Screen>
        <DetailsHomeNavigator.Screen
          name="DetailHome"
          component={DetailHome}>
        </DetailsHomeNavigator.Screen>
        <DetailsHomeNavigator.Screen
          name="AnotherDetailsHome"
          component={AnotherDetailsHome}>
        </DetailsHomeNavigator.Screen>
      </DetailsHomeNavigator.Navigator>
  )
}

function MyTabs(){
  return (
    <Tab.Navigator
      initialRouteName="Home"
      screenOptions={{
        tabBarActiveTintColor: 'purple',
      }}
    >
      <Tab.Screen name='Home' component={StackDetailHome} 
        options={{
          tabBarLabel:'Home',
          tabBarIcon: ({color, size})=> (
            <FontAwesome5 name="home" size={30} color={color} />
          ),
          headerShown:false,
        }}
      />
      <Tab.Screen name='Users' component={Users}
        options={{
          tabBarLabel:'Users',
          tabBarIcon: ({color, size})=> (
            <FontAwesome5 name="user" size={30} color={color} />
          )
        }}
      />
      <Tab.Screen name='Settings' component={Settings}
        options={{
          tabBarLabel:'Settings',
          tabBarIcon: ({color, size})=> (
            <AntDesign name="setting" size={24} color={color} />
          )
         }}
      />
    </Tab.Navigator>
  )
};

export default function navegacion() {
  return(
    <NavigationContainer>
      <MyTabs/>
    </NavigationContainer>
  )
}