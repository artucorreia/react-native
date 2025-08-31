import { Text, View } from 'react-native';
import { styles } from './style';

export function Header(props: { name: string; value: string }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Bem vindo, {props.name}</Text>
      <View style={styles.middleContainer}>
        <Text style={styles.text}>Voce gastou hoje</Text>
        <Text style={styles.valueText}>R$ {props.value}</Text>
      </View>
      <View style={styles.bottomContainer}>
        <Text style={styles.text}>ESCOLHER PERÍODO: </Text>
        <View style={styles.periodContainer}>
          <Text style={styles.text}>Hoje</Text>
          <Text style={styles.text}>Essa semana</Text>
          <Text style={styles.text}>Esse mês</Text>
        </View>
      </View>
    </View>
  );
}
