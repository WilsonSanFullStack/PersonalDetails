import { useNavigation, type NavigationProp } from "@react-navigation/native";
import {
  Pressable,
  Text,
  View,
  getPressableTextColor,
  useAppTheme,
} from "../theme";

export type PublicStackParamList = {
  Welcome: undefined;
  Login: undefined;
  RegisterUser: undefined;
};

export default function ScreenWelcome() {
  const navigation = useNavigation<NavigationProp<PublicStackParamList>>();
  const { colors} = useAppTheme();

  return (
    <View variant='center' style={{flex:1, padding: 24}} >
      <Text variant='title' style={{marginBottom: 8}}>
        Agenda App Movil
      </Text>
      <Text variant='bodyMuted' style={{marginBottom: 32, textAlign: 'center'}}>
        Bienvenido a Agenda App Movil, la aplicacion que puedes usar para revisar tus estadisticas desde cualquier lugar.
      </Text>


      <View style={{width: '100%', maxWidth: 360, gap: 12}}>
        <Pressable
        variant='primary'
        onPress={() => navigation.navigate('Login')}>
          <Text style={{color: getPressableTextColor('primary', colors)}}>Iniciar sesión</Text>
        </Pressable>
        <Pressable
        variant='secondary'
        onPress={() => navigation.navigate('RegisterUser')}>
          <Text style={{color: getPressableTextColor('secondary', colors)}}>
            Registrarse
          </Text>
        </Pressable>
      </View>

    </View>
  )

}