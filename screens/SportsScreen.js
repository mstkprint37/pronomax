import React from "react";
import { ScrollView, Text, TouchableOpacity, StyleSheet } from "react-native";
import { SPORTS } from "../data/sports";
import { colors } from "../theme/colors";

export default function SportsScreen({ selectedSport, setSelectedSport, goHome }) {
  const chooseSport = (sport) => { setSelectedSport(sport); goHome(); };
  return <ScrollView style={styles.content} showsVerticalScrollIndicator={false}><Text style={styles.section}>Tous les sports</Text><TouchableOpacity style={[styles.sportButton, selectedSport === "Tous" && styles.active]} onPress={() => chooseSport("Tous")}><Text style={styles.sportText}>Tous les sports</Text></TouchableOpacity>{SPORTS.map((sport) => <TouchableOpacity key={sport} style={[styles.sportButton, selectedSport === sport && styles.active]} onPress={() => chooseSport(sport)}><Text style={styles.sportText}>{sport}</Text></TouchableOpacity>)}</ScrollView>;
}
const styles = StyleSheet.create({ content:{flex:1}, section:{color:colors.text,fontSize:22,fontWeight:"bold",marginBottom:14}, sportButton:{backgroundColor:"rgba(16, 26, 52, 0.9)",padding:18,borderRadius:16,marginBottom:10}, active:{backgroundColor:colors.primary}, sportText:{color:colors.text,fontSize:18,fontWeight:"bold"} });
