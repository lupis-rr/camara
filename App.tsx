import React, {useState,useEffect,useRef} from 'react';
import { CameraView, useCameraPermissions, CameraType, Camera } from 'expo-camera';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View,Button,Image } from 'react-native';

export default function App() {
  const [facing, setFacing]=useState<CameraType>('back');
  const [photoUri, setPhotoUri]= useState<string | null>(null);
  const[permission, requestPermission]= useCameraPermissions();
  const cameraRef= useRef<CameraView>(null);

  if (!permission){
    return(
      <View style={styles.centered}>
        <Text>Cargando permisos......</Text>
      </View>
    );
  }

   if (!permission.granted){
    return(
      <View style={styles.centered}>
        <Text>Permiso de camara requerido</Text>
        <Button onPress={requestPermission} title='Conceder permiso'/>
      </View>
    );
  }

  const takePicture = async ()=> {
     if (cameraRef.current){
      const photo= await cameraRef.current.takePictureAsync();
      setPhotoUri(photo?.uri ?? null);
  }
  };
  return(
      <View style={styles.container}>
        {photoUri ? (
          <View style={styles.preview}>
        <Image source={{ uri: photoUri }} style={styles.image}/>
        <Button title='Volver a la camara' onPress={() =>setPhotoUri(null)} />
      </View>
  ) : (
    <CameraView
    style={styles.camera}
    facing={facing}
    ref={cameraRef}
    >
      <View style={styles.buttonContainer}>
        <Button
          title='Cambiar Camara'
          onPress={()=> setFacing(facing=== 'back' ? 'front' : 'back')}
          />
      </View>
    </CameraView>
  )}
    {!photoUri && (
      <View style={styles.buttonContainer2}>
        <Button title="Tomar foto" onPress={takePicture} />
      </View>
    )}
  </View>
);}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  camera:{
    flex:1,
    justifyContent: 'flex-end',
  },
  buttonContainer:{
    alignSelf: 'center',
    marginBottom: 20,
  },
  buttonContainer2:{
    alignSelf: 'center',
    marginBottom: 20,
  },
  centered:{
    flex:1,
    justifyContent: 'center',
    alignItems:'center',
  },
  preview:{
    flex:1,
    justifyContent:'center',
    alignItems:'center',
  }, 
  image:{
    flex:1,
    width: '100%',

  },
});
