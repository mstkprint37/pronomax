import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { colors } from "../theme/colors";

export default function ComboScreen({ combo, validateCombo }) {
  const comboConfidence = combo.length === 0 ? 0 : Math.round(combo.reduce((sum, p) => sum + p.confiance, 0) / combo.length);
  return <View style={styles.card}><Text style={styles.section}>Mon combiné</Text>{combo.length === 0 ? <Text style={styles.empty}>Aucun pronostic ajouté.</Text> : combo.map((item, index) => <Text key={`${item.match}-${index}`} style={styles.comboItem}>{index + 1}. {item.match} — {item.prono}</Text>)}<Text style={styles.confidence}>Fiabilité globale : {comboConfidence}/100</Text>{combo.length > 0 && <TouchableOpacity style={styles.greenButton} onPress={validateCombo}><Text style={styles.buttonText}>Valider le combiné fictif</Text></TouchableOpacity>}</View>;
}
const styles = StyleSheet.create({ card:{backgroundColor:colors.card,padding:16,borderRadius:20,marginBottom:15,borderWidth:1,borderColor:colors.cardBorder}, section:{color:colors.text,fontSize:22,fontWeight:"bold",marginBottom:14}, empty:{color:colors.muted}, comboItem:{color:colors.text,marginBottom:8}, confidence:{color:colors.success,fontWeight:"bold",marginTop:8}, greenButton:{backgroundColor:colors.green,padding:13,borderRadius:14,alignItems:"center",marginTop:18}, buttonText:{color:colors.text,fontWeight:"bold"} });
