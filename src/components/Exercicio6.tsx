import { useState } from "react";
import { Alert, Button, FlatList, Pressable, StyleSheet, Text, TextInput, View } from "react-native";

type ItemCompra = {
    nome: string
}

export default function Exercicio6(){
    const [item, setItem] = useState<string>('');
    const [lista, setLista] = useState<ItemCompra[]>([]);
    const [selecionado, setSelecionado] = useState<ItemCompra>();

    function adicionarItem(){
        if(item.trim() === ''){
            Alert.alert('Preencha o item da lista');
            return
        }

        const itemNovo: ItemCompra = {
            nome: item
        }

        setLista((anterior) => [...anterior, itemNovo]);
        setItem('');
    }

    function removerItem(itemCompra: ItemCompra){
        setLista(lista.filter((item) => item !== itemCompra))
    }

    return(
        <View>
            <Text>Lista de Compras</Text>
            <Text>Item da lista</Text>
            <TextInput 
                value={item}
                onChangeText={setItem}
                style={styles.campo}/>
            <Button 
                title={"Adicionar"}
                onPress={adicionarItem}/> 
            <FlatList
                data={lista}
                renderItem={(item)=>{
                    return(
                        <View style={[styles.card, (selecionado === item.item) && { backgroundColor: '#0ae9c8' }]}>
                            <Pressable
                                onPress={()=>{setSelecionado((anterior) => (anterior === item.item) ? undefined : item.item) }}>
                                <Text>Item {item.index + 1}: {item.item.nome}</Text>
                            </Pressable>

                            <Button 
                                title={"Del"}
                                color={'red'}
                                onPress={() => {removerItem(item.item)}}/>
                        </View>
                    )
                }}
                ListEmptyComponent={()=>{
                    return(
                        <Text style={{fontSize: 20}}>Sem Itens Cadastrados</Text>
                    )
                }}/>
        </View>
    )
}

const styles = StyleSheet.create({
    card: {
        borderWidth: 2,
        borderRadius: 5,
        margin: 5,
        padding: 5,
        flexDirection: 'row',
        justifyContent: 'space-between'
    },
    campo: {
        borderWidth: 2,
        borderRadius: 5, 
    }
})