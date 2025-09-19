import { useState } from "react";
import {
  Button,
  Image,
  Modal,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { ToDoListData } from "./components/ToDoListData";

export default function Index() {
  const legdayImg = require("../assets/images/legday.png");
  const groceriesImg = require("../assets/images/groceries.png");
  const chestdayImg = require("../assets/images/chestday.jpg");
  const cheatdayImg = require("../assets/images/cheatday.png");

  const [isModalVisible, setIsModalVisible] = useState(false);

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView>
        <Button
          title="Add To The List"
          onPress={() => setIsModalVisible(true)}
          color="#50c1f1ff"
        ></Button>
        <View style={styles.card}>
          <View style={styles.nameContainer}>
            <Text style={styles.name}>{ToDoListData[0].title}</Text>
          </View>
          <View style={styles.nameContainer}>
            <Text style={styles.descriptionText}>
              {ToDoListData[0].description}
            </Text>
          </View>
          <Image source={legdayImg} style={styles.image}></Image>
        </View>
        <View style={styles.card}>
          <View style={styles.nameContainer}>
            <Text style={styles.name}>{ToDoListData[2].title}</Text>
          </View>
          <View style={styles.nameContainer}>
            <Text style={styles.descriptionText}>
              {ToDoListData[2].description}
            </Text>
          </View>
          <Image source={groceriesImg} style={styles.image}></Image>
        </View>
        <View style={styles.card}>
          <View style={styles.nameContainer}>
            <Text style={styles.name}>{ToDoListData[3].title}</Text>
          </View>
          <View style={styles.nameContainer}>
            <Text style={styles.descriptionText}>
              {ToDoListData[3].description}
            </Text>
          </View>
          <Image source={chestdayImg} style={styles.image}></Image>
        </View>
        <View style={styles.card}>
          <View style={styles.nameContainer}>
            <Text style={styles.name}>{ToDoListData[4].title}</Text>
          </View>
          <View style={styles.nameContainer}>
            <Text style={styles.descriptionText}>
              {ToDoListData[4].description}
            </Text>
          </View>
          <Image source={cheatdayImg} style={styles.image}></Image>
        </View>
      </ScrollView>

      <Modal
        visible={isModalVisible}
        onRequestClose={() => setIsModalVisible(false)}
        animationType="slide"
        style={styles.modal}
      >
        <View style={styles.container}>
          <Pressable onPress={() => setIsModalVisible(false)}>
            <Text>Close the Modal</Text>
          </Pressable>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  titleText: {
    fontWeight: "bold",
    fontSize: 44,
  },
  card: {
    backgroundColor: "white",
    borderRadius: 16,
    borderWidth: 2,
    padding: 16,
    margin: 16,
    ...Platform.select({
      ios: {
        shadowColor: "#333",
        shadowOffset: { width: 2, height: 2 },
        shadowOpacity: 0.3,
        shadowRadius: 4,
      },
      android: {
        elevation: 5,
      },
    }),
  },
  nameContainer: {
    flexDirection: "row",
    justifyContent: "center",
    marginBottom: 5,
  },
  name: {
    fontSize: 30,
    fontWeight: "bold",
  },
  descriptionText: {
    fontSize: 22,
  },
  image: {
    width: 250,
    height: 250,
    justifyContent: "center",
  },
  modal: {
    flex: 1,
    backgroundColor: "teal",
    padding: 60,
  },
});
