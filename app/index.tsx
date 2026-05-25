import { CameraView, useCameraPermissions } from 'expo-camera'
import * as Location from 'expo-location'
import * as Notifications from 'expo-notifications'
import React, { useEffect, useRef, useState } from 'react'
import {
  Alert,
  Button,
  Image,
  StyleSheet,
  Text,
  View,
} from 'react-native'

import { supabase } from '../lib/supabase'

// NOTIFICATION HANDLER
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
  }),
})

export default function Index() {
  const cameraRef = useRef<any>(null)

  const [permission, requestPermission] = useCameraPermissions()

  const [photoUri, setPhotoUri] = useState<string | null>(null)
  const [latitude, setLatitude] = useState('')
  const [longitude, setLongitude] = useState('')

  // REQUEST NOTIFICATION PERMISSION
  useEffect(() => {
    const requestNotificationPermission = async () => {
      await Notifications.requestPermissionsAsync()
    }

    requestNotificationPermission()
  }, [])

  if (!permission) {
    return <View />
  }

  if (!permission.granted) {
    return (
      <View style={styles.container}>
        <Text>Camera permission required</Text>
        <Button title="Grant Permission" onPress={requestPermission} />
      </View>
    )
  }

  // FUNCTION TO SHOW NOTIFICATION
  const sendNotification = async (
    title: string,
    body: string
  ) => {
    await Notifications.scheduleNotificationAsync({
      content: {
        title,
        body,
      },
      trigger: null,
    })
  }

  const takePhoto = async () => {
    try {
      // REQUEST LOCATION PERMISSION
      const locationPermission =
        await Location.requestForegroundPermissionsAsync()

      if (!locationPermission.granted) {
        Alert.alert('Location permission denied')

        await sendNotification(
          'Location Failed',
          'Location permission denied'
        )

        return
      }

      // GET CURRENT LOCATION
      const location = await Location.getCurrentPositionAsync({})

      const lat = location.coords.latitude.toString()
      const long = location.coords.longitude.toString()

      setLatitude(lat)
      setLongitude(long)

      // TAKE PHOTO
      const photo = await cameraRef.current.takePictureAsync()

      setPhotoUri(photo.uri)

      // CREATE FILE NAME
      const fileName = `photo-${Date.now()}.jpg`

      // CONVERT IMAGE TO ARRAY BUFFER
      const arraybuffer = await fetch(photo.uri).then((res) =>
        res.arrayBuffer()
      )

      // UPLOAD TO SUPABASE STORAGE
      const { error: uploadError } = await supabase.storage
        .from('images')
        .upload(`camera/${fileName}`, arraybuffer, {
          contentType: 'image/jpeg',
        })

      if (uploadError) {
        await sendNotification(
          'Upload Failed',
          `Latitude: ${lat}\nLongitude: ${long}`
        )

        throw uploadError
      }

      // GET PUBLIC URL
      const { data } = supabase.storage
        .from('images')
        .getPublicUrl(`camera/${fileName}`)

      const imageUrl = data.publicUrl

      // INSERT DATA INTO DATABASE
      const { error: dbError } = await supabase
        .from('photo')
        .insert([
          {
            latitude: lat,
            longitude: long,
            image_url: imageUrl,
          },
        ])

      if (dbError) {
        await sendNotification(
          'Database Insert Failed',
          `Latitude: ${lat}\nLongitude: ${long}`
        )

        throw dbError
      }

      // SUCCESS NOTIFICATION
      await sendNotification(
        'Data Successfully Saved',
        `Latitude: ${lat}\nLongitude: ${long}`
      )

      Alert.alert('Success', 'Photo uploaded successfully')
    } catch (error: any) {
      Alert.alert('Error', error.message)
      console.log(error)
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        Camera + Geolocation + Supabase
      </Text>

      <CameraView
        ref={cameraRef}
        style={styles.camera}
        facing="back"
      />

      <Button title="Take Photo" onPress={takePhoto} />

      {photoUri && (
        <>
          <Image source={{ uri: photoUri }} style={styles.preview} />

          <Text>Latitude: {latitude}</Text>
          <Text>Longitude: {longitude}</Text>
        </>
      )}
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    gap: 12,
  },

  title: {
    fontSize: 20,
    fontWeight: 'bold',
  },

  camera: {
    width: 300,
    height: 400,
    borderRadius: 10,
    overflow: 'hidden',
  },

  preview: {
    width: 200,
    height: 200,
    marginTop: 10,
  },
})