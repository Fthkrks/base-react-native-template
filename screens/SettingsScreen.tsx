import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function SettingsScreen() {
  return (
    <SafeAreaView className="flex-1 bg-gray-100">
      <View className="flex-1 p-5">
        <Text className="text-3xl font-bold text-gray-800 mb-8 text-center">Ayarlar</Text>
        <View className="bg-white rounded-lg shadow-lg">
          <TouchableOpacity className="flex-row justify-between items-center p-5 border-b border-gray-200">
            <Text className="text-base text-gray-800">Bildirimler</Text>
            <Text className="text-base text-gray-600">Açık</Text>
          </TouchableOpacity>
          <TouchableOpacity className="flex-row justify-between items-center p-5 border-b border-gray-200">
            <Text className="text-base text-gray-800">Tema</Text>
            <Text className="text-base text-gray-600">Açık</Text>
          </TouchableOpacity>
          <TouchableOpacity className="flex-row justify-between items-center p-5">
            <Text className="text-base text-gray-800">Dil</Text>
            <Text className="text-base text-gray-600">Türkçe</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
}
