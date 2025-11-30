import React, {useState} from 'react'; 
import { Text, StyleSheet, View, TouchableOpacity, Image, TextInput } from 'react-native'
import { useNavigation } from '@react-navigation/native';

import image1 from './image/logobmti.png'

const Login = () => {
  const navigation = useNavigation();
  const [nama,setNama] = useState ('');
  const [password,setPassword] = useState ('');

  return(
    <View style={styles.container}>
      <Image style={styles.gambar1} source={image1}/>
      <Text style={styles.Tekswelcome}>SELAMAT DATANG</Text>
      <View style={{marginTop: 50}}>
        <Text style={styles.Teks}>Nama</Text>
        <TextInput style={styles.Inputnama} value={nama} onChangeText={(text) => setNama(text)} placeholder='Nama Pengguna ...'/>
      </View>
      <View style={{marginTop: 20}}>
        <Text style={styles.Teks}>Kata Sandi</Text>
        <TextInput style={styles.Inputnama} value={password} onChangeText={(text) => setPassword(text)} secureTextEntry={true} placeholder='Kata Sandi ...'/>
      </View>
      <TouchableOpacity onPress={()=> navigation.navigate('Home')}>
        <View style={styles.Boxmasuk}>
            <Text style={styles.Teksbutton}>MASUK</Text> 
        </View>
      </TouchableOpacity>
    </View>
  )
}

export default Login

const styles = StyleSheet.create ({
  container: {
    margin: 20
  },

  Teks: {
    fontSize: 20,
    color: 'black',
    fontWeight: 'bold',
  },

  Tekswelcome: {
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    marginTop: 30,
  },

  Teksbutton: {
    fontSize: 18,
    color: 'white',
    fontWeight: 'bold'
  },

  Boxmasuk: {
    backgroundColor: '#1a80b7ff',
    padding: '11',
    borderRadius: 1000,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 80,
    width: '70%',
    alignSelf: 'center'
  },

  Inputnama: {
    borderColor: 'black',
    borderWidth: 0.5,
    borderRadius: 10,
    marginTop: 10,
    paddingLeft: 10,
    paddingTop: 15,
    paddingBottom: 15,
  },

  gambar1: {
    width: 160,
    height: 160,
    alignSelf: 'center',
    marginTop: 110
  },
})