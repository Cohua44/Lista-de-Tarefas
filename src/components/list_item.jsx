import { StyleSheet, View } from "react-native";
import CheckBox from "./checkbox";
import Label from "./label";
export default function ListItem({ tarefa }) {
  return (
    <View style={style.view}>
        <CheckBox checked={tarefa.feito} />
        <Label>{tarefa.titulo}</Label>
    </View>
  );
}
const style = StyleSheet.create({
    view: {
        flexDirection: 'row', 
        alignItems: 'center', 
        marginBottom: 8, 
        paddingHorizontal: 8,

    }
})