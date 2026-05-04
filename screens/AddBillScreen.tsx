import React from 'react';
import { View } from 'react-native';
import BillForm from '../components/BillForm';

export default function AddBillScreen({ navigation }: any) {
  const handleSubmit = (billData: any) => {
    console.log('New bill:', billData);
    alert(`Bill "${billData.name}" added!`);
    navigation.goBack();
  };

  return (
    <View className="flex-1 bg-white">
      <BillForm onSubmit={handleSubmit} />
    </View>
  );
}