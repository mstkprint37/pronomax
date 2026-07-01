import React from "react";
import { ScrollView, Text, TouchableOpacity, StyleSheet } from "react-native";
import MatchCard from "../components/MatchCard";
import { colors } from "../theme/colors";

export default function HomeScreen({ pronos, onAnalysis, onAddCombo, onSmartCombo }) {
  return <ScrollView style={styles.content} showsVerticalScrollIndicator={false}><Text style={styles.section}>Pronostics du jour</Text><TouchableOpacity style={styles.smartButton} onPress={onSmartCombo}><Text style={styles.buttonText}>Générer mon combiné prudent</Text></TouchableOpacity>{pronos.map((item, index) => <MatchCard key={`${item.match}-${index}`} item={item} onAnalysis={onAnalysis} onAddCombo={onAddCombo} />)}</ScrollView>;
}
const styles = StyleSheet.create({ content:{flex:1}, section:{color:colors.text,fontSize:22,fontWeight:"bold",marginBottom:14}, smartButton:{backgroundColor:colors.purple,padding:15,borderRadius:16,alignItems:"center",marginBottom:15}, buttonText:{color:colors.text,fontWeight:"bold"} });
