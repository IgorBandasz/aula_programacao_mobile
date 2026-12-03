import { useRouter } from "expo-router";
import { Button, Text, View } from "react-native";

export default function Index(){

    const router = useRouter();
    return (
        <View>
            <Text>Tela index dos tabs e do aplicativo</Text>

            <Button 
                title="Navegar Exemplo Tela"
                onPress={()=>{router.navigate('/exemploTela')}}/>
        </View>
    )
}