import { useRouter } from "expo-router";
import { Button, Text, View } from "react-native";

export default function Index(){

    const numero: number = 5;

    const pessoa = {
        nome: 'Cláudio',
        sobrenome: 'Silva'
    }

    const router = useRouter();
    return (
        <View>
            <Text>Tela index dos tabs e do aplicativo</Text>

            <Button 
                title="Navegar Exemplo Tela"
                onPress={()=>{
                    router.navigate({
                        pathname: '/exemploTela',
                        params: {
                            mensagem: 'Bom sábado',
                            numero: numero.toString(),
                            pessoa: JSON.stringify(pessoa)
                        }
                    })
                }}/>
        </View>
    )
}