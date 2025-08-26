import { useState } from 'react';
import { View } from "react-native";
import Botão from "../components/button";
import ListItem from '../components/list_item';
import Input from "../components/text_imput";
import Title from "../components/title";
export default function Index(){
    const [textTyped, setTextTyped] = useState("")
    const [tasks, setTasks] = useState([])
    function pegarTexto(){
        const newTask = {
            id: tasks.length + 1,           
            titulo: textTyped,        
            feito: false          
        };
            setTasks([...tasks, newTask]),
            setTextTyped("")
}

    return(
        <View>
            <Title tipo="h1">Lista de tarefas</Title>
            <Input
            placeholder={"Digite aqui a tarefa"}
            onTextChange={setTextTyped}
            value={textTyped}/>
            
            <Botão
            click={pegarTexto}>
                Adicionar
            </Botão>

            {tasks.map(tarefa => (
        <ListItem key={tarefa.id} tarefa={tarefa} />
  ))}
        </View>
    );

}

