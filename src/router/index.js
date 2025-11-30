import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { View, Image } from 'react-native';

import image1 from '../pages/image/dashboardicon.png';
import image2 from '../pages/image/datasiswa.png';
import image3 from '../pages/image/jurusanicon.png';
import image4 from '../pages/image/profilicon.png';

import { Welcome, Login, Home, Datasiswa, Editsiswa, Tambahsiswa, Jurusan, Tambahjurusan, Profil, Editjurusan, } from '../pages/index';


const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

const TabNavigator = () => {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused, color, size }) => {
          let iconSource;

          if (route.name === 'Dashboard') {
            iconSource = image1;
          } else if (route.name === 'Datasiswa') {
            iconSource = image2;
          } else if (route.name === 'Jurusan') {
            iconSource = image3;
          } else if (route.name === 'Profil') {
            iconSource = image4;
          }

          return (
            <View style={{ justifyContent: 'center', alignItems: 'center' }}>
              <Image
                source={iconSource}
                style={{ width: 30, height: 30, tintColor: color }}
                resizeMode="contain"
              />
            </View>
          );
        },

        tabBarActiveTintColor: '#1a80b7ff',
        tabBarInactiveTintColor: 'gray',
      })}
    >
      <Tab.Screen name="Dashboard" component={Home} options={{ headerShown: false }} />
      <Tab.Screen name="Datasiswa" component={Datasiswa} options={{ headerShown: false }} />
      <Tab.Screen name="Jurusan" component={Jurusan} options={{ headerShown: false }} />
      <Tab.Screen name="Profil" component={Profil} options={{ headerShown: false }} />
    </Tab.Navigator>
  );
};

const Router = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Welcome" component={Welcome} />
      <Stack.Screen name="Login" component={Login} />
      <Stack.Screen name="Home" component={TabNavigator} />
      <Stack.Screen name="Datasiswa" component={Datasiswa} />
      <Stack.Screen name="Tambahsiswa" component={Tambahsiswa} />
      <Stack.Screen name="Editsiswa" component={Editsiswa} />
      <Stack.Screen name="Jurusan" component={Jurusan} />
      <Stack.Screen name="Tambahjurusan" component={Tambahjurusan} />
      <Stack.Screen name="Editjurusan" component={Editjurusan} />
      <Stack.Screen name="Profil" component={Profil} />
    </Stack.Navigator>
  );
};

export default Router;
