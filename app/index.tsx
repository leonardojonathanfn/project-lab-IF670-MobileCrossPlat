import { CameraView, useCameraPermissions } from 'expo-camera'
import * as Location from 'expo-location'
import * as Notifications from 'expo-notifications'
import React, { useEffect, useRef, useState } from 'react'
import {
  Alert,
  Button,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native'

import { supabase } from '../lib/supabase'

import {
  incrementFailed,
  incrementSuccess,
} from '../store/counter.slice'

import {
  useAppDispatch,
  useAppSelector,
} from '../store/hooks'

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

  const dispatch = useAppDispatch()

  const { successCount, failedCount } =
    useAppSelector((state) => state.counter)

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

        dispatch(incrementFailed())

        await sendNotification(
          'Upload Status',
          `${successCount} successful, ${
            failedCount + 1
          } unsuccessful`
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
        dispatch(incrementFailed())

        await sendNotification(
          'Upload Status',
          `${successCount} successful, ${
            failedCount + 1
          } unsuccessful\nLatitude: ${lat}\nLongitude: ${long}`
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
        dispatch(incrementFailed())

        await sendNotification(
          'Upload Status',
          `${successCount} successful, ${
            failedCount + 1
          } unsuccessful\nLatitude: ${lat}\nLongitude: ${long}`
        )

        throw dbError
      }

      // SUCCESS
      dispatch(incrementSuccess())

      await sendNotification(
        'Upload Status',
        `${successCount + 1} successful, ${failedCount} unsuccessful\nLatitude: ${lat}\nLongitude: ${long}`
      )

      Alert.alert('Success', 'Photo uploaded successfully')
    } catch (error: any) {
      Alert.alert('Error', error.message)
      console.log(error)
    }
  }

  return (
    <ScrollView
      contentContainerStyle={styles.scrollContainer}
    >
      <View style={styles.container}>
        <Text style={styles.title}>
          Camera + Geolocation + Supabase
        </Text>

        <Text>
          Success: {successCount} | Failed: {failedCount}
        </Text>

        <CameraView
          ref={cameraRef}
          style={styles.camera}
          facing="back"
        />

        <Button title="Take Photo" onPress={takePhoto} />

        {photoUri && (
          <>
            <Image
              source={{ uri: photoUri }}
              style={styles.preview}
            />

            <Text>Latitude: {latitude}</Text>
            <Text>Longitude: {longitude}</Text>
          </>
        )}
      </View>
    </ScrollView>
  )
}

const styles = StyleSheet.create({
  scrollContainer: {
    flexGrow: 1,
  },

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
    textAlign: 'center',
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