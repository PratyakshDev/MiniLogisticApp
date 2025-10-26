import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useNavigation } from '@react-navigation/native';

const ShipmentDetailsScreen = ({ route }) => {
  const { shipment } = route.params;
  const [status, setStatus] = useState(shipment.status);
  const navigation = useNavigation();

  const handleStatusUpdate = async (newStatus) => {
    setStatus(newStatus);
    await AsyncStorage.setItem(`shipment_${shipment.id}`, newStatus);
    Alert.alert('Success', `Shipment marked as ${newStatus}`);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Shipment Details</Text>
      <Text>Shipment ID: {shipment.shipmentId}</Text>
      <Text>Sender: {shipment.sender}</Text>
      <Text>Receiver: {shipment.customerName}</Text>
      <Text>Weight: {shipment.weight}</Text>
      <Text>Status: {status}</Text>

      <TouchableOpacity style={styles.button} onPress={() => handleStatusUpdate('In Transit')}>
        <Text style={styles.buttonText}>Mark as Picked</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.button} onPress={() => handleStatusUpdate('Delivered')}>
        <Text style={styles.buttonText}>Mark as Delivered</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.button, { backgroundColor: 'green' }]}
        onPress={() =>
          navigation.navigate('LiveTracking', {
            pickupCoords: shipment.pickupCoords,
            dropCoords: shipment.dropCoords,
          })
        }
      >
        <Text style={styles.buttonText}>Track Live</Text>
      </TouchableOpacity>
    </View>
  );
};

export default ShipmentDetailsScreen;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', padding: 20 },
  title: { fontSize: 22, fontWeight: 'bold', marginBottom: 20 },
  button: { backgroundColor: '#007AFF', padding: 12, borderRadius: 8, marginVertical: 8 },
  buttonText: { color: '#fff', fontWeight: 'bold', textAlign: 'center' },
});
