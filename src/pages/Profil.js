import { Text, StyleSheet, View, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';

const Profil = () => {
  const navigation = useNavigation();
  return (
    <View style={styles.container}>
      <View style={styles.containerTeks}>
        <Text style={styles.Teks}>UHUY DULU</Text>
        <TouchableOpacity>
          <View style={styles.buttonLogout}>
            <Text style={{ color: 'white', fontWeight: 'bold' }}>Logout</Text>
          </View>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default Profil;

const styles = StyleSheet.create({
  container: {
    margin: 15,
    width: '100%',
    height: '100%',
    justifyContent: 'center',  
    alignItems: 'center',     
  },

  containerTeks: {
    justifyContent: 'center',
    alignItems: 'center',
  },

  Teks: {
    fontSize: 30,
    color: 'black',
    textAlign: 'center',
    fontWeight: 'bold',
  },

  buttonLogout: {
    alignSelf: 'center',
    backgroundColor: '#d52929ff',
    padding: 15,
    marginTop: 10,
    width: 100,
    alignItems: 'center',
    borderRadius: 50,
  },
});
