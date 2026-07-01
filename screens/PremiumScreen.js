import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { colors } from "../theme/colors";

export default function PremiumScreen() {
  return <View style={styles.card}><Text style={styles.section}>PronoMax Premium</Text><Text style={styles.premium}>Analyse IA avancée</Text><Text style={styles.premium}>Combinés prudents automatiques</Text><Text style={styles.premium}>Statistiques détaillées</Text><Text style={styles.premium}>Historique complet</Text><Text style={styles.price}>4,99€/mois</Text><TouchableOpacity style={styles.goldButton}><Text style={styles.goldText}>Débloquer Premium</Text></TouchableOpacity></View>;
}
const styles = StyleSheet.create({ card:{backgroundColor:colors.card,padding:16,borderRadius:20,marginBottom:15,borderWidth:1,borderColor:colors.cardBorder}, section:{color:colors.text,fontSize:22,fontWeight:"bold",marginBottom:14}, premium:{color:"#E5E7EB",fontSize:16,marginBottom:10}, price:{color:colors.gold,fontSize:28,fontWeight:"bold",marginVertical:15}, goldButton:{backgroundColor:colors.gold,padding:14,borderRadius:14,alignItems:"center"}, goldText:{color:"#111827",fontWeight:"bold"} });
