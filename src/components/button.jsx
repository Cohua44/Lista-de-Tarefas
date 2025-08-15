import { Button, StyleSheet } from "react-native";
export default function Botão({children, click}){
    return(
        <Button 
        title={children}
        onPress={click}
        style={style.button}/>

    );
}
const style = StyleSheet({
    button: {
        backgroundColor: '#61dafb',
        fontSize: 20,
        color: '#20232a',
    },
})