import React, {useState} from 'react'; 
import { Text, StyleSheet, View, TouchableOpacity, Image, TextInput, Pressable, ScrollView } from 'react-native'
import { useNavigation } from '@react-navigation/native';
import image1 from './image/logobmti.png'

const Tambahjurusan = () => {
  const navigation = useNavigation();
  const [tjurusan,setTjurusan] = useState ('');

  return(
    <View style={styles.container}>
      <View style={styles.Boxheader}>
        <Text style={{
            fontSize: 18,
            color: '#1a80b7ff'
            }}>Selamat Datang di</Text>
        <Text style={styles.Teksheader2}>LAB RPL BBPPMPV BMTI</Text>
        <Image style={styles.gambar1} source={image1}/>
      </View>

      {/* CONTENT */}

      <Text style={styles.TekseditS}>TAMBAH JURUSAN</Text>
      <View style={styles.Content}>
        <View style={styles.ContainerNIS}>
          <Text style={styles.Teksnis}>Nama Jurusan</Text>
          <TextInput style={styles.Mnis} value={tjurusan} onChangeText={(text) => setTjurusan(text)} placeholder='Masukkan Nama Jurusan . . .'/>
        </View>
        <View style={styles.containerTsimpan}>
          <TouchableOpacity>
            <View style={styles.Tsimpan}>
              <Text style={{fontWeight: 'bold', color: 'white', }}>SIMPAN</Text>
            </View>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  )
}

export default Tambahjurusan

const styles = StyleSheet.create ({
  container: {
    margin: 10
  },

  Boxheader: {
    borderRadius: 22,
    padding: 19,
    paddingBottom: 22,
    marginTop: 10,
    backgroundColor: '#ffffffff'
  },

  Content: {
    marginTop: 30,
    padding: 8,
    
  },

  Teks: {
    fontSize: 50,
    color: 'black',
  },

  Teksheader2: {
    marginTop: 5,
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1a80b7ff',
  },

  TekseditS: {
    marginTop: 70,
    fontSize: 25,
    fontWeight: 'bold',
    textAlign: 'center'
  },

  Teksnis: {
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 12
  },

  Mnis: {
    borderWidth: 0.5,
    borderColor: '#a4a4a4ff',
    borderRadius: 8,
    paddingLeft: 10,
    marginTop: 3,
    backgroundColor: '#ffffff',
  },

  containerTsimpan: {
    alignSelf: 'center',
    verticalAlign: 'bottom',
    position: 'absolute',
    marginTop: 160
  },

  Tsimpan: {
    alignSelf: 'center',
    marginTop: 20, 
    backgroundColor: '#1a80b7ff',
    padding: 14,
    width: 150,
    alignItems: 'center',
    borderRadius: 30,
  },

  gambar1: {
    width: 75, 
    height: 75,
    alignSelf: 'flex-end',
    position: 'absolute',
    marginRight: '5%',
    marginTop: '2%'
  },

  triangleIcon: {
    width: 13, 
    height: 13,
    marginRight: 12
  }
})