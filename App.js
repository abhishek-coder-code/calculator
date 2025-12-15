import { View, Text } from "react-native";
import React from "react";
import CalculatorPage from "./Screen/CalculatorPage";
import { SafeAreaView } from "react-native-safe-area-context";

const App = () => {
  return (
    <SafeAreaView style={{flex:1, backgroundColor:"black",}}>
      <CalculatorPage />
    </SafeAreaView>
  );
};

export default App;
