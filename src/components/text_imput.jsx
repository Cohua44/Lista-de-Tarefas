import { StyleSheet, TextInput } from "react-native";
export default function Input({placeholder, onTextChange, value}){
    return(
    <TextInput
    style = {style.input}
    editable
    placeholder = {placeholder}
    onChangeText={onTextChange}
    value={value}
    />
    );

}
const style = StyleSheet.create({
    input:{
    height: 40,
    margin: 12,
    borderWidth: 1,
    padding: 10,
    },

});