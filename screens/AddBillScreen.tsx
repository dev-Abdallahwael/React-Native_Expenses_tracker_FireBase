import React, { useState } from 'react';
import { View, ActivityIndicator } from 'react-native';
import axios from 'axios';
import BillForm from '../components/BillForm';

const FIREBASE_URL = 'https://reactnative-399da-default-rtdb.firebaseio.com';

export default function AddBillScreen({ navigation }: any) {
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (billData: any) => {
    try {
      setLoading(true);
      
      // Add bill to Firebase
      await axios.post(`${FIREBASE_URL}/bills.json`, billData);
      
      alert(`Bill "${billData.name}" added!`);
      navigation.goBack();
    } catch (error) {
      console.error('Error adding bill:', error);
      alert('Failed to add bill');
    } finally {
      setLoading(false);
    }
  };

  return (
    <View className="flex-1 bg-white">
      {loading && (
        <View className="absolute inset-0 bg-black/30 items-center justify-center z-50">
          <ActivityIndicator size="large" color="#9333ea" />
        </View>
      )}
      <BillForm onSubmit={handleSubmit} loading={loading} />
    </View>
  );
}