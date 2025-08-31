import { View, FlatList } from 'react-native';

// style
import { styles } from './style';

// components
import { IconButton } from '../components/icon-button';
import { Header } from '../components/header';
import { Card } from '../components/card';

const data = [
  { id: '1', name: 'Batata frita', value: '10', date: '31/08/2025' },
  { id: '2', name: 'Bateria', value: '10', date: '22/07/2025' },
  { id: '3', name: 'Pastel', value: '10', date: '07/04/2025' },
  { id: '4', name: 'Tortilete', value: '10', date: '21/02/2025' },
  { id: '5', name: 'Pneu', value: '10', date: '29/08/2025' },
  { id: '6', name: 'Aspirador de pó', value: '10', date: '28/07/2025' },
];

export default function Index() {
  return (
    <View style={styles.container}>
      <Header name="Arthur" value="500" />

      <View style={styles.buttonsContainer}>
        <IconButton iconName="plane" />
        <IconButton iconName="house" />
        <IconButton iconName="burger" />
        <IconButton iconName="car" />
        <IconButton iconName="wrench" />
      </View>

      <FlatList
        style={styles.cardsContainer}
        data={data}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <Card item={item.name} value={item.value} date={item.date}></Card>
        )}
        ItemSeparatorComponent={() => <View style={{ height: 30 }} />}
      />
    </View>
  );
}
