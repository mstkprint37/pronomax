import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { colors } from "../theme/colors";

export default function RankingScreen({ score }) {
  return <View style={styles.card}><Text style={styles.section}>Classement</Text><Text style={styles.rank}>1. Toi — {score} pts</Text><Text style={styles.rank}>2. Alex — 420 pts</Text><Text style={styles.rank}>3. Sam — 360 pts</Text><Text style={styles.rank}>4. Jordan — 280 pts</Text></View>;
}
const styles = StyleSheet.create({ card:{backgroundColor:colors.card,padding:16,borderRadius:20,marginBottom:15,borderWidth:1,borderColor:colors.cardBorder}, section:{color:colors.text,fontSize:22,fontWeight:"bold",marginBottom:14}, rank:{color:colors.text,fontSize:17,marginBottom:10} });
