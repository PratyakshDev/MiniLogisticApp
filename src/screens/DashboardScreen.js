import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet, ActivityIndicator } from 'react-native';
import { useAuth } from '../context/AuthContext';
import shipmentsData from '../data/shipments.json';
import { useNavigation, useIsFocused } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';

const DashboardScreen = () => {
  const [shipments, setShipments] = useState([]);
  const [loading, setLoading] = useState(true);
  const { logout } = useAuth();
  const navigation = useNavigation();
  const isFocused = useIsFocused(); // 👈 Detect when screen comes back

  useEffect(() => {
    const loadShipments = async () => {
      setLoading(true);

      // Start from base data
      const updatedShipments = await Promise.all(
        shipmentsData.map(async (shipment) => {
          const storedStatus = await AsyncStorage.getItem(`shipment_${shipment.id}`);
          if (storedStatus) {
            return { ...shipment, status: storedStatus }; // update from storage
          }
          return shipment;
        })
      );

      setShipments(updatedShipments);
      setLoading(false);
    };

    if (isFocused) {
      loadShipments(); // 👈 refresh every time user returns
    }
  }, [isFocused]);

  const renderItem = ({ item }) => (
    <TouchableOpacity
      style={styles.card}
      onPress={() => navigation.navigate('ShipmentDetails', { shipment: item })}
    >
      <Text style={styles.shipmentId}>Shipment ID: {item.shipmentId}</Text>
      <Text>Customer: {item.customerName}</Text>
      <Text>Pickup: {item.pickup}</Text>
      <Text>Drop: {item.drop}</Text>
      <Text style={styles.status}>Status: {item.status}</Text>
    </TouchableOpacity>
  );

  if (loading) {
    return (
      <View style={styles.loader}>
        <ActivityIndicator size="large" color="blue" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Shipments Dashboard</Text>
        <TouchableOpacity onPress={logout}>
          <Text style={styles.logout}>Logout</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={shipments}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
      />
    </View>
  );
};

export default DashboardScreen;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', padding: 10 },
  title: { fontSize: 22, fontWeight: 'bold', color: '#333' },
  card: { backgroundColor: '#f2f2f2', padding: 15, borderRadius: 10, marginVertical: 8 },
  shipmentId: { fontWeight: 'bold', fontSize: 16 },
  status: { marginTop: 5, fontWeight: 'bold', color: '#007AFF' },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 15 },
  logout: { color: 'red', fontWeight: 'bold' },
  loader: { flex: 1, justifyContent: 'center', alignItems: 'center' },
});
