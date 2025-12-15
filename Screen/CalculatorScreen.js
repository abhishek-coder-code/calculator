import { View, Text, ScrollView } from 'react-native'
import React from 'react'

const CalculatorScreen = ({value}) => {
  return (
   <View style={{}}>
    <Text style={{color:"white", fontSize:30, textAlign:"right"}}>{value}</Text>
   </View>
   
  )
}

export default CalculatorScreen