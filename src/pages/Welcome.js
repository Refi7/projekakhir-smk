import { Text, StyleSheet, View, TouchableOpacity, Image } from 'react-native'
import { useNavigation } from '@react-navigation/native';

import image1 from './image/logobmti.png'

const Welcome = () => {
  const navigation = useNavigation();

  return(
    <View style={styles.container}>
      <Image style={styles.gambar1} source={image1}/>
      <Text style={styles.Tekswelcome}>SELAMAT DATANG</Text>
        <Text style={styles.Deskripsiwelcome}>
        Semua yang kamu butuhkan untuk mengatur kegiatan belajar ada disini. Yuk masuk dan mulai kelola kelasmu dengan cara yang lebih mudah, praktis dan menyenangkan untuk mendukung proses belajar yang lebih efektif.
        </Text>
        <TouchableOpacity onPress={()=> navigation.navigate('Login')}>
          <View style={styles.Boxmasuk}>
              <Text style={styles.Teksbutton}>MASUK</Text> 
          </View>
        </TouchableOpacity>
        
        <Text style={styles.Teksbuttom}>© SMKMAHARDHIKA - 2025</Text>
        
    </View>
  )
}

export default Welcome

const styles = StyleSheet.create ({
  container: {
    margin: 10
  },

  Tekswelcome: {
    fontSize: 22,
    fontWeight: 'bold',
    textAlign: 'center',
    marginTop: 70,
  },

  Deskripsiwelcome: {
    fontSize: 16,
    marginTop: 35,
    width: 320,
    textAlign: 'center',
    alignSelf: 'center'

  },

  Teksbutton: {
    fontSize: 18,
    color: 'white',
    fontWeight: 'bold'
  },

  Teksbuttom: {
    textAlign: 'center',
    bottom: 1,
    marginTop: '140',
    fontSize: 15
  },

  Boxmasuk: {
    backgroundColor: '#1a80b7ff',
    padding: '11',
    borderRadius: 1000,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 50,
    width: '80%',
    alignSelf: 'center'
  },

  gambar1: {
    width: 160,
    height: 160,
    alignSelf: 'center',
    marginTop: 130
  },
})