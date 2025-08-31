import { Text, View } from 'react-native';
import { styles } from './style';

export function Card(props: { item: string; value: string; date: string }) {
  return <View style={styles.container}>
    <Text>{props.item} (R$ {props.value})</Text>
    <Text>{props.date}</Text>
  </View>;
}
