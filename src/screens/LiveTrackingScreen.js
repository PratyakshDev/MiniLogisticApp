import React, { useEffect, useRef, useState } from 'react';
import { View, Text, StyleSheet, ActivityIndicator } from 'react-native';
import MapView, { Marker, Polyline } from 'react-native-maps';
import Geolocation from '@react-native-community/geolocation';

const LiveTrackingScreen = ({ route }) => {
  const { pickupCoords, dropCoords } = route.params || {};
  const [currentLocation, setCurrentLocation] = useState(null);
  const mapRef = useRef(null);

  useEffect(() => {
    Geolocation.getCurrentPosition(
      (pos) => setCurrentLocation(pos.coords),
      (err) => console.log('Error:', err),
      { enableHighAccuracy: true, timeout: 15000, maximumAge: 10000 }
    );
  }, []);

  if (!currentLocation || !pickupCoords || !dropCoords) {
    return (
      <View style={styles.loader}>
        <ActivityIndicator size="large" color="blue" />
        <Text>Loading map...</Text>
      </View>
    );
  }

  return (
    <View style={styles.mapContainer}>
      <MapView
        ref={mapRef}
        style={styles.map}
        showsUserLocation
        onMapReady={() => {
          mapRef.current.fitToCoordinates(
            [
              {
                latitude: Number(pickupCoords.latitude),
                longitude: Number(pickupCoords.longitude),
              },
              {
                latitude: Number(dropCoords.latitude),
                longitude: Number(dropCoords.longitude),
              },
            ],
            {
              edgePadding: { top: 100, right: 100, bottom: 100, left: 100 },
              animated: true,
            }
          );
        }}
      >
        <Marker
          coordinate={{
            latitude: Number(pickupCoords.latitude),
            longitude: Number(pickupCoords.longitude),
          }}
          title="Pickup"
        />
        <Marker
          coordinate={{
            latitude: Number(dropCoords.latitude),
            longitude: Number(dropCoords.longitude),
          }}
          title="Drop"
          pinColor="green"
        />
        <Polyline
          coordinates={[
            {
              latitude: Number(pickupCoords.latitude),
              longitude: Number(pickupCoords.longitude),
            },
            {
              latitude: Number(dropCoords.latitude),
              longitude: Number(dropCoords.longitude),
            },
          ]}
          strokeColor="blue"
          strokeWidth={3}
        />
      </MapView>
    </View>
  );
};

export default LiveTrackingScreen;

const styles = StyleSheet.create({
  mapContainer: { flex: 1 },
  map: { flex: 1 },
  loader: { flex: 1, justifyContent: 'center', alignItems: 'center' },
});
