import { View, Text, ScrollView } from "react-native";
import React, { useState } from "react";
import Entypo from "@expo/vector-icons/Entypo";
import ClaculatorKey from "./ClaculatorKey";
import CalculatorScreen from "./CalculatorScreen";

const CalculatorPage = () => {

  const [value, setValue] = useState("0")
  return (
    <View style={{ flex: 1, backgroundColor: "black"}}>
      
        <View style={{ alignSelf: "flex-end" }}>
          <Entypo name="dots-two-vertical" size={30} color="white" />
        </View>
        <View
          style={{
            flexDirection: "row",
            justifyContent: "space-between",
            padding: 12,
            marginTop: 5,
          }}
        >
          <Text style={{ color: "white", fontSize: 15, fontWeight: 500 }}>
            Calculator
          </Text>
          <Text style={{ color: "white", fontSize: 15, fontWeight: 500 }}>
            Exchange Rate
          </Text>
          <Text style={{ color: "white", fontSize: 15, fontWeight: 500 }}>
            Unit Converter
          </Text>
        </View>

        {/* Display area */}
        <View style={{flex:4, justifyContent:"flex-end", marginTop:30}}>
          <CalculatorScreen value={value}  />
        </View>

          

      
    
        {/* calculator keys */}
        <View style={{flex:7, backgroundColor:"rgba(43, 46, 48, 1)",padding:25}}>
          <ClaculatorKey setValue={setValue} value={value}  />
        </View>
    </View>
  );
};

export default CalculatorPage;
