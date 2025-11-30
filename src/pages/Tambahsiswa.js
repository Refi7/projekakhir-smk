import React, {useState} from 'react'; 
import { Text, StyleSheet, View, TouchableOpacity, Image, TextInput, Pressable, ScrollView } from 'react-native'
import { useNavigation } from '@react-navigation/native';
import image1 from './image/logobmti.png'
import image2 from './image/triangleicon.png'

const Tambahsiswa = () => {
  const navigation = useNavigation();
    const [nis,setNis] = useState ('');
    const [nama,setNama] = useState ('');
    const [alamat,setAlamat] = useState ('');

    // FUNCTION COMPONENT
    const [openJk, setOpenJk] = useState(false);
    const [openJurusan, setOpenJurusan] = useState(false);

    const [jk, setJk] = useState("Pilih Jenis Kelamin");
    const [jurusan, setJurusan] = useState("Pilih Jurusan");
    const djkelamin = ["Laki-laki", "Perempuan"];
    const djurusan = ["Rekayasa Perangkat Lunak", "Desain Komunikasi Visual", "Teknik Komputer Jaringan", "Akuntansi"];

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
      <View>
        <Text style={styles.TekseditS}>TAMBAH SISWA</Text>
          <View style={styles.Content}>
            <View style={styles.ContainerNIS}>
              <Text style={styles.Teksnis}>NIS</Text>
              <TextInput style={styles.Mnis} value={nis} onChangeText={(text) => setNis(text)} placeholder='Masukkan NIS Siswa . . .'/>
            </View>
            <View style={styles.ContainerNIS}>
              <Text style={styles.Teksnis}>NAMA</Text>
              <TextInput style={styles.Mnis} value={nama} onChangeText={(text) => setNama(text)} placeholder='Masukkan Nama Siswa . . .'/>
            </View>
            
            {/* DROPDOWN JENIS KELAMIN */}
            <View style={styles.dropdownJk}>
              <Text style={{marginBottom: 8, fontWeight: 'bold', fontSize: 17}}>Jenis Kelamin</Text>
                <Pressable 
                  style={styles.dropdown} 
                  onPress={() => setOpenJk(!openJk)}>
                  <View style={{flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center'}}>
                    <Text style={{fontSize: 16}}>{jk}</Text>
                      <Image source={image2} style={styles.triangleIcon}/>
                  </View>
                </Pressable>

                {openJk && (
                  <View style={styles.menu}>
                    {djkelamin.map((item, index) => (
                      <Pressable 
                        key={index} 
                        style={styles.item}
                        onPress={() => {
                          setJk(item);
                          setOpenJk(false);
                        }}>
                        <Text>{item}</Text>
                      </Pressable>
                    ))}
                  </View>
                )}
            </View>

            <View style={styles.ContainerNIS}>
              <Text style={styles.Teksnis}>ALAMAT</Text>
              <TextInput style={styles.Malamat} value={alamat} onChangeText={(text) => setAlamat(text)} multiline={true} placeholder='Masukkan Alamat Lengkap . . .'/>
            </View>

            {/* DROPDOWN JURUSAN */}
            <View style={styles.dropdownJurusan}>
              <Text style={{marginBottom: 8, fontWeight: 'bold', fontSize: 17}}>Jurusan</Text>
                <Pressable 
                  style={styles.dropdown} 
                  onPress={() => setOpenJurusan(!openJurusan)}>
                    <View style={{flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center'}}>
                      <Text style={{fontSize: 16}}>{jurusan}</Text>
                      <Image source={image2} style={styles.triangleIcon}/>
                    </View>
                </Pressable>

                {openJurusan && (
                  <View style={{height: 80}}>
                    <ScrollView>
                      <View style={styles.menu}>
                        {djurusan.map((item, index) => (
                          <Pressable 
                            key={index} 
                            style={styles.item}
                            onPress={() => {
                              setJurusan(item);
                              setOpenJurusan(false);
                            }}>
                            <Text>{item}</Text>
                          </Pressable>
                        ))}
                      </View>
                    </ScrollView>
                  </View>
                )}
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
    </View>
  )
}

export default Tambahsiswa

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
    marginTop: 8,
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
    marginTop: 30,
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

  Malamat: {
    borderWidth: 0.5,
    borderColor: '#a4a4a4ff',
    borderRadius: 8,
    paddingLeft: 10,
    marginTop: 3,
    height: 100,
    backgroundColor: '#ffffff',
    textAlignVertical: 'top' ,
    fontSize: 18
  },

  dropdownJk: {
    marginTop: 12,
    backgroundColor: '#ffffff',
    padding: '10',
    borderRadius: 8,
    borderWidth: 0.5,
    borderColor: '#a4a4a4ff'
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

  dropdownJurusan: {
    marginTop: 12,
    backgroundColor: '#ffffff',
    padding: '10',
    borderRadius: 8,
    borderWidth: 0.5,
    borderColor: '#a4a4a4ff'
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

  containerTsimpan: {
    alignSelf: 'center',
    verticalAlign: 'bottom',
    position: 'absolute',
    marginTop: 580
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