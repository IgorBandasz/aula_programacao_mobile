import { useLocalSearchParams } from "expo-router";
import { Text, View } from "react-native";

type Pessoa = {
    nome: string, 
    sobrenome: string
}

export default function ExemploTela(){
    const { mensagem, numero, pessoa } = useLocalSearchParams<{mensagem: string, numero: string, pessoa: string}>();

    const numeroInt = Number.parseInt(numero);

    const pessoaObjeto: Pessoa = JSON.parse(pessoa);

    return(
        <View>
            <Text>Exemplo Tela: {mensagem}</Text>
            <Text>Número: {numeroInt}</Text>
            <Text>Pessoa: Nome: {pessoaObjeto.nome}   Sobrenome: {pessoaObjeto.sobrenome}</Text>
        </View>
    )
}