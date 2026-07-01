import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { colors } from "../theme/colors";

export default function Header({ score }) {
  return <><Text style={styles.logo}>PRONOMAX ARENA</Text><Text style={styles.subtitle}>Zéro argent. 100% challenge.</Text><View style={styles.scoreBox}><Ionicons name="trophy" size={22} color={colors.gold} /><Text style={styles.scoreText}>{score} points</Text></View></>;
}
const styles = StyleSheet.create({ logo:{color:colors.text,fontSize:28,fontWeight:"bold"}, subtitle:{color:colors.muted,marginBottom:12}, scoreBox:{backgroundColor:"rgba(16, 26, 52, 0.9)",padding:12,borderRadius:16,flexDirection:"row",alignItems:"center",gap:10,marginBottom:12}, scoreText:{color:colors.text,fontWeight:"bold",fontSize:16} });
