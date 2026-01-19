import { TouchableOpacity, TouchableOpacityProps } from "react-native";
// Mudamos o import para carregar direto da pasta do MaterialIcons
import MaterialIcons from "@expo/vector-icons/MaterialIcons";

type Props = TouchableOpacityProps & {
    // Usamos o typeof direto no componente importado
    name: keyof typeof MaterialIcons.glyphMap; 
}

export function ButtonIcon({ name, ...rest }: Props) {
    return (
        <TouchableOpacity 
            {...rest}
        >
            <MaterialIcons 
                name={name} 
                size={32} 
                
            />
        </TouchableOpacity>
    );
}