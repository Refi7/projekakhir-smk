import { Text, StyleSheet, View, TouchableOpacity, ScrollView, Image } from 'react-native'
import { useNavigation } from '@react-navigation/native';
import image1 from './image/logobmti.png'
import image2 from './image/studenicon.png'
import image3 from './image/kuncipas.png'

const Home = () => {
  const navigation = useNavigation();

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

        <ScrollView showsVerticalScrollIndicator={false}>
            <View style={styles.containerKonten}>
                <Text style={{
                    fontSize: 20,
                    color: 'black',
                    fontWeight: 'bold'
                }}>Selamat Pagi, </Text>
                <Text style={{
                    fontSize: 18,
                    color: 'black',
                }}>Selamat datang di dashboard!</Text>
            

            {/* 4 box */}
            <View style={styles.container4box}>
                <View style={{flexDirection: 'row'}}>   
                    <View style={styles.boxSiswa}>
                        <Text style={{textAlign: 'center'}}>Siswa</Text>
                    </View> 
                    <View style={styles.boxSiswa}>
                        <Text style={{textAlign: 'center'}}>Jurusan</Text>
                    </View>
                </View>
                <View style={{flexDirection: 'row'}}>
                    <TouchableOpacity onPress={()=> navigation.navigate('Datasiswa')}>
                        <View style={styles.boxdataSiswa}>
                            <Image source={image2} style={styles.etaWeh}/>
                            <Text style={{textAlign: 'center', fontWeight: 'bold'}}>Data Siswa</Text>
                        </View>
                    </TouchableOpacity>
                    <TouchableOpacity onPress={()=> navigation.navigate('Jurusan')}>
                        <View style={styles.boxdataSiswa}>
                            <Image source={image3} style={styles.etaWehh}/>
                            <Text style={{textAlign: 'center', fontWeight: 'bold'}}>Jurusan</Text>
                        </View>
                    </TouchableOpacity>
                </View>
            </View>
            <Text style={{
                fontSize: 20,
                fontWeight: 'bold',
                marginTop: 20
            }}>Aktivitas terbaru</Text>
          </View>
        </ScrollView>
    </View>
  )
}

export default Home

const styles = StyleSheet.create ({
  container: {
    margin: 15
  },

  containerKonten: {
    marginTop: 30,
    height: 1000
  },

  container4box: {
    alignSelf: 'center'
  },

  Boxheader: {
    borderRadius: 22,
    padding: 19,
    paddingBottom: 22,
    marginTop: 10,
    backgroundColor: '#ffffffff'
  },

  boxSiswa: {
    backgroundColor: 'white',
    width: 160,
    height: 100,
    margin: 12,
    marginTop: 20,
    justifyContent: 'center',
    borderRadius: 10
  },

  boxdataSiswa: {
    backgroundColor: 'white',
    width: 160,
    height: 110,
    margin: 12,
    marginTop: 10,
    justifyContent: 'center',
    borderRadius: 10
  },

  Teksheader2: {
    marginTop: 5,
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1a80b7ff',
  },

  gambar1: {
    width: 75, 
    height: 75,
    alignSelf: 'flex-end',
    position: 'absolute',
    marginRight: '5%',
    marginTop: '2%'
  },

  etaWeh: {
    width: 35, 
    height: 35,
    alignSelf: 'center'
  },

  etaWehh: {
    width: 26, 
    height: 26,
    alignSelf: 'center'
  }
})