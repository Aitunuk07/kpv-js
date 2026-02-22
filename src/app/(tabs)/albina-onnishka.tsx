import { IconSymbol } from "@/components/ui/icon-symbol";
import { Button, StyleSheet, Text, View } from "react-native";

export default function NavigationScreen() {
  return (
    <View style={styles.container}>
      <IconSymbol size={60} name="location.fill" color="#007AFF" />
      
      <Text style={styles.title}>Navigation Page</Text>
      
      <Text style={styles.subtitle}>
        Here you can add maps, routes or location features.
      </Text>

      <Button
        title="Show Alert"
        onPress={() => alert("Navigation activated!")}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginTop: 20,
  },
  subtitle: {
    fontSize: 16,
    marginVertical: 10,
    textAlign: "center",
  },
});





//import { Link } from 'expo-router';
//import { StyleSheet } from 'react-native';

//import { ThemedText } from '@/components/themed-text';
//import { ThemedView } from '@/components/themed-view';

//export default function AlbinaScreen() {
  //return (
    //<ThemedView style={styles.container}>
      //<ThemedText type="title">This is Albina page</ThemedText>

      //<Link href="/" dismissTo style={styles.link}>
        //<ThemedText type="link">Albina</ThemedText>
      //</Link>
    //</ThemedView>
  //);
//}

//const styles = StyleSheet.create({
  //container: {
    //flex: 1,
    //alignItems: 'center',
    //justifyContent: 'center',
    //padding: 20,
  //},

  //link: {
    //marginTop: 15,
    //paddingVertical: 15,
  //},
//});