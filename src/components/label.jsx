import { StyleSheet, Text } from "react-native";
export default function Label({children}){
    return(
            <Text style={style.label}>
              {children}
            </Text>
    );
}
const style = StyleSheet.create({
    label: {
        fontSize: 16,
        marginLeft: 8,
    },
})