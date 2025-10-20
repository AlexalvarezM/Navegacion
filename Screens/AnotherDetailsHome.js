import { View, Text } from 'react-native';
import React from 'react';
import { useNavigation } from '@react-navigation/native';

export default function AnotherDetailHome () {
  const navigation = useNavigation();
  return (
    <View style={{backgroundColor: '#1b2', flex:1, justifyContent: 'center', alignItems:'center'}}>
      <Text>AnotherDetailHome</Text>
    </View>
  )
}