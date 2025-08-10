import React from 'react';
import { View, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function ProfileScreen() {
  return (
    <SafeAreaView className="flex-1 bg-gray-100">
      <View className="flex-1 justify-center items-center p-5">
        <Text className="text-3xl font-bold text-gray-800 mb-3">Profil</Text>
        <Text className="text-lg text-gray-600 mb-8">Kullanıcı bilgileri</Text>
        <View className="bg-white p-5 rounded-lg shadow-lg">
          <Text className="text-base text-gray-800 mb-3">Ad: Kullanıcı</Text>
          <Text className="text-base text-gray-800">Email: user@example.com</Text>
        </View>
      </View>
    </SafeAreaView>
  );
}
