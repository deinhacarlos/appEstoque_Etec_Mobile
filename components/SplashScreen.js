import React, { useEffect } from "react";
import { View, ActivityIndicator, Image, StyleSheet } from 'react-native';

const SplashScreen = ({ navigation }) => {
    useEffect(() => {
        // Define a duração do splash (4 segundos)
        const timer = setTimeout(() => {
            navigation.replace('Home'); // Após o tempo, navega p/ tela de Home
        }, 4000);

        return () => clearTimeout(timer); // limpa o timer quando o componente for desmontado
    }, [navigation]);

    return (
        
        <View style={styles.container}> 
            <Image 
              
                source={{uri:'https://br.freepik.com/vetores-gratis/aparelhos-sobre-fundo-cinza_5853661.htm#fromView=keyword&page=1&position=1&uuid=ede65b73-2363-4d47-b10e-d5b80477d8b4&query=Eletrodomesticos+logo/'}} 
                
                style={styles.splashImage} 
            />
            <ActivityIndicator size="large" color="#0000ff" style={styles.loader} />
        </View>
    );
};


const styles = StyleSheet.create({ 

    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center', 
        backgroundColor: '#fff',
    },
    splashImage: {
        width: 150,
        height: 150,
        marginBottom: 20,
    },
    loader: {
        marginTop: 20,
    },
});

export default SplashScreen;