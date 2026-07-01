import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { colors } from "../theme/colors";

export default function MatchCard({ item, onAnalysis, onAddCombo }) {
  return <View style={styles.card}><Text style={styles.sportLabel}>{item.sport}</Text><Text style={styles.match}>{item.match}</Text><Text style={styles.prono}>Pronostic : {item.prono}</Text><Text style={styles.confidence}>Fiabilité : {item.confiance}/100</Text><Text style={styles.risk}>Risque : {item.risque}</Text><TouchableOpacity style={styles.button} onPress={() => onAnalysis(item)}><Text style={styles.buttonText}>Voir l’analyse IA</Text></TouchableOpacity><TouchableOpacity style={styles.darkButton} onPress={() => onAddCombo(item)}><Text style={styles.buttonText}>Ajouter au combiné</Text></TouchableOpacity></View>;
}
const styles = StyleSheet.create({ card:{backgroundColor:colors.card,padding:16,borderRadius:20,marginBottom:15,borderWidth:1,borderColor:colors.cardBorder}, sportLabel:{color:"#60A5FA",fontWeight:"bold",marginBottom:4}, match:{color:colors.text,fontSize:20,fontWeight:"bold"}, prono:{color:"#E5E7EB",marginTop:8,fontSize:16}, confidence:{color:colors.success,fontWeight:"bold",marginTop:8}, risk:{color:colors.warning,fontWeight:"bold",marginTop:4}, button:{backgroundColor:colors.primary,padding:13,borderRadius:14,alignItems:"center",marginTop:14}, darkButton:{backgroundColor:colors.darkButton,padding:13,borderRadius:14,alignItems:"center",marginTop:10}, buttonText:{color:colors.text,fontWeight:"bold"} });
