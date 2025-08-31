import { TouchableOpacity, Text } from 'react-native';
import Icon from 'react-native-vector-icons/FontAwesome6';
import { styles } from './style';

export function IconButton(props: { iconName: string }) {
  return (
    <TouchableOpacity activeOpacity={0.7} style={styles.button}>
      <Icon name={props.iconName} size={20} color="#fff"></Icon>
    </TouchableOpacity>
  );
}
