import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    backgroundColor: '#3F8978',
    width: '100%',
    alignItems: 'center',
    paddingBottom: 20,
    paddingTop: 60,
    borderBottomRightRadius: 40,
    borderBottomLeftRadius: 40,
  },
  title: {
    fontWeight: 'bold',
    color: '#fff',
    fontSize: 30,
  },
  middleContainer: {
    alignItems: 'center',
    paddingVertical: 80,
  },
  bottomContainer: {
    alignItems: 'center',
    paddingBottom: 16,
  },
  text: {
    color: '#fff',
    fontSize: 18,
  },
  valueText: {
    color: '#fff',
    fontSize: 28,
    fontWeight: 'bold',
  },
  periodContainer: {
    width: '85%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingTop: 10,
  },
});
