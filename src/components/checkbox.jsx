import { useState } from "react";
import { Switch } from "react-native";
export default function CheckBox(){
    const [checked, setIsChecked] = useState(false);
      function toggleCheckbox() {
    setIsChecked(!checked);
  }

  return (
   
      <Switch
        value={checked}
        onValueChange={toggleCheckbox}
      />
  );
}
