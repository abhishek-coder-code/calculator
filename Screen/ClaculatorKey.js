import { View, Text, Pressable } from "react-native";
import React, { useState } from "react";
import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import Entypo from "@expo/vector-icons/Entypo";
import AntDesign from "@expo/vector-icons/AntDesign";
import Fontisto from "@expo/vector-icons/Fontisto";
import FontAwesome5 from "@expo/vector-icons/FontAwesome5";

const ClaculatorKey = ({ setValue, value }) => {
  const isNav = (val) => {
    return (
      val === "+" || val === "-" || val === "*" || val === "/" || val === "%"
    );
  };

  const handlePress = (val) => {
    if (val == "C") {
      setValue("0");
    } else if (val == "=") {
      if (
        value.slice(-1) == "+" ||
        value.slice(-1) == "-" ||
        value.slice(-1) == "*" ||
        value.slice(-1) == "/" ||
        value.slice(-1) == "%" ||
        value.slice(-1) == "."
      ) {
        setValue(value.slice(0, -1));
      } else {
        setValue(`${eval(value)}`);
      }
    } else if (val == "back") {
      setValue(value.slice(0, -1));
    } else {
      if (value == "0") {
        if (isNav(val)) {
          setValue(value + val);
        } else {
          setValue(val);
        }
      } else if (isNav(val)) {
        if (
          value.slice(-1) == "+" ||
          value.slice(-1) == "-" ||
          value.slice(-1) == "*" ||
          value.slice(-1) == "/" ||
          value.slice(-1) == "%" ||
          value.slice(-1) == "."
        ) {
          setValue(value.slice(0, -1) + val);
        } else {
          setValue(value + val);
        }
      } else {
        setValue(value + val);
      }
    }
  };

  return (
    <View style={{ flex: 1, justifyContent: "space-between", padding: 6 }}>
      {/* First row of calculator button */}
      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-between",
          marginTop: 10,
        }}
      >
        <Pressable onPress={() => handlePress("C")}>
          <View>
            <Text style={[styles.text, { color: "#08f2eeff" }]}>C</Text>
          </View>
        </Pressable>

        <Pressable onPress={() => handlePress("%")}>
          <View>
            <Text style={[styles.text, { color: "#08f2eeff" }]}>%</Text>
          </View>
        </Pressable>

        <Pressable onPress={() => handlePress("back")}>
          <View>
            <Entypo name="erase" size={24} color="#08f2eeff" />
          </View>
        </Pressable>

        <Pressable onPress={() => handlePress("/")}>
          <View>
            <MaterialCommunityIcons
              name="division"
              size={24}
              color="#08f2eeff"
            />
          </View>
        </Pressable>
      </View>

      {/* Second row of calculator button */}
      <View style={{ flexDirection: "row", justifyContent: "space-between" }}>
        <Pressable onPress={() => handlePress("7")}>
          <View>
            <Text style={styles.text}>7</Text>
          </View>
        </Pressable>

        <Pressable onPress={() => handlePress("8")}>
          <View>
            <Text style={styles.text}>8</Text>
          </View>
        </Pressable>

        <Pressable onPress={() => handlePress("9")}>
          <View>
            <Text style={styles.text}>9</Text>
          </View>
        </Pressable>

        <Pressable onPress={() => handlePress("*")}>
          <View>
            <Entypo name="cross" size={24} color="#08f2eeff" />
          </View>
        </Pressable>
      </View>

      {/* Third row of calculator button */}
      <View style={{ flexDirection: "row", justifyContent: "space-between" }}>
        <Pressable onPress={() => handlePress("4")}>
          <View>
            <Text style={styles.text}>4</Text>
          </View>
        </Pressable>

        <Pressable onPress={() => handlePress("5")}>
          <View>
            <Text style={styles.text}>5</Text>
          </View>
        </Pressable>

        <Pressable onPress={() => handlePress("6")}>
          <View>
            <Text style={styles.text}>6</Text>
          </View>
        </Pressable>

        <Pressable onPress={() => handlePress("-")}>
          <View>
            <AntDesign name="minus" size={24} color="#08f2eeff" />
          </View>
        </Pressable>
      </View>

      {/* Fourth row of calculator button */}
      <View style={{ flexDirection: "row", justifyContent: "space-between" }}>
        <Pressable onPress={() => handlePress("1")}>
          <View>
            <Text style={styles.text}>1</Text>
          </View>
        </Pressable>

        <Pressable onPress={() => handlePress("2")}>
          <View>
            <Text style={styles.text}>2</Text>
          </View>
        </Pressable>

        <Pressable onPress={() => handlePress("3")}>
          <View>
            <Text style={styles.text}>3</Text>
          </View>
        </Pressable>

        <Pressable onPress={() => handlePress("+")}>
          <View>
            <Fontisto name="plus-a" size={24} color="#08f2eeff" />
          </View>
        </Pressable>
      </View>

      {/* Fifth row of calculator button */}
      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <Pressable onPress={() => handlePress("00")}>
          <View>
            <Text style={styles.text}>00</Text>
          </View>
        </Pressable>

        <Pressable onPress={() => handlePress("0")}>
          <View>
            <Text style={styles.text}>0</Text>
          </View>
        </Pressable>

        <Pressable onPress={() => handlePress(".")}>
          <View>
            <Entypo name="dot-single" size={24} color="white" />
          </View>
        </Pressable>

        <Pressable onPress={() => handlePress("=")}>
          <View>
            <FontAwesome5 name="equals" size={24} color="#08f2eeff" />
          </View>
        </Pressable>
      </View>
    </View>
  );
};

const styles = {
  text: {
    color: "white",
    fontSize: 24,
    fontWeight: 600,
  },
};
export default ClaculatorKey;
