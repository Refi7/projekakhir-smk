import React, {useState} from 'react'; 
import { Text, StyleSheet, View, TouchableOpacity, TextInput, Image, Pressable, ScrollView, FlatList } from 'react-native'
import { useNavigation } from '@react-navigation/native';
import image1 from './image/triangleicon.png'

const Jurusan = () => {
  const navigation = useNavigation();
  const [cari,setCari] = useState ('');

  return(
    <View style={styles.container}>
      <Text style={styles.Teks}>JURUSAN</Text>
      <View style={{
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginTop: 30
        }}>
        <TextInput style={styles.Caridata} value={cari} onChangeText={(text) => setCari(text)} placeholder='🔍 Cari Nama Jurusan ...'/>
        <TouchableOpacity onPress={()=> navigation.navigate('Tambahjurusan')}>
          <View style={styles.containerTomboltambahSiswa}>
            <Text style={{color: 'white', fontWeight: 'bold'}}>Tambah Jurusan</Text>
          </View>
        </TouchableOpacity>
      </View>


      {/* DATA SISWA */}
      <ScrollView showsVerticalScrollIndicator={false}>
          <View style={{height: 1000, marginTop: 25}}>
            <View style={styles.containerDataSiswa}>
              <Text style={styles.dataNama}>Chili Oil</Text>

                <View style={{flexDirection: 'row', justifyContent: 'flex-end'}}>
                  <TouchableOpacity onPress={()=> navigation.navigate('Editjurusan')}>
                    <View style={styles.tomboleditdata}>
                      <Text style={{color: 'white', fontWeight: 'bold'}}>Edit</Text>
                    </View>
                  </TouchableOpacity>
                  <TouchableOpacity>
                    <View style={styles.tombolhapusdata}>
                      <Text style={{color: 'white', fontWeight: 'bold'}}>Hapus</Text>
                    </View>
                  </TouchableOpacity>
                </View>
            </View>
          </View>
      </ScrollView>
    </View>
  )
}

export default Jurusan

const styles = StyleSheet.create ({
  container: {
    margin: 15
  },

  containerTomboltambahSiswa: {
    backgroundColor: '#1a80b7ff',
    padding: 11,
    borderRadius: 30,
    paddingLeft: 25,
    paddingRight: 25,
  },

  containerDataSiswa: {
    backgroundColor: '#ffff',
    padding: 11,
    borderRadius: 8,
    marginBottom: 12,
    height: 110,
  },

  Teks: {
    fontSize: 30,
    color: 'black',
    fontWeight: 'bold',
    textAlign: 'center',
    marginTop: 30
  },

  Caridata: {
    borderWidth: 0.5,
    borderRadius: 30,
    paddingLeft: 30,
    paddingRight: 35,
    width: '58%',
    backgroundColor: '#ffffff',
  },

  dropdownJurusan: {
    marginTop: 20,
    backgroundColor: '#ffffff',
    padding: '10',
    borderRadius: 8
  },

  dropdown: {
    padding: 7,
    borderRadius: 8,
  },

  item: {
    padding: 10,
    borderBottomWidth: 1,
    borderColor: '#ddd'
  },

  dataNama: {
    borderBottomWidth: 0.5,
    paddingBottom: 6,
    fontWeight: 'bold',
    fontSize: 16,
    marginBottom: 13
  },

  tomboleditdata: {
    padding: 13,
    width: 85,
    borderRadius: 50,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
    backgroundColor: '#1a80b7ff'
  },

  tombolhapusdata: {
    padding: 13,
    width: 85,
    borderRadius: 50,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
    backgroundColor: '#e00909ff'
  },


  // STYLE ICON-ICON
  triangleIcon: {
    width: 13, 
    height: 13,
    marginRight: 12
  }
})