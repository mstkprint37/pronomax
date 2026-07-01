import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { colors } from "../theme/colors";

export default function BottomNavigation({ screen, setScreen }) {
  return <View style={styles.nav}><NavButton icon="home" label="Accueil" active={screen === "home"} onPress={() => setScreen("home")} /><NavButton icon="football" label="Sports" active={screen === "sports"} onPress={() => setScreen("sports")} /><NavButton icon="albums" label="Combiné" active={screen === "combo"} onPress={() => setScreen("combo")} /><NavButton icon="podium" label="Classement" active={screen === "ranking"} onPress={() => setScreen("ranking")} /><NavButton icon="diamond" label="Premium" active={screen === "premium"} onPress={() => setScreen("premium")} /></View>;
}
function NavButton({ icon, label, active, onPress }) { return <TouchableOpacity style={styles.navButton} onPress={onPress}><Ionicons name={icon} size={22} color={active ? colors.primary : colors.muted} /><Text style={[styles.navText, active && styles.navTextActive]}>{label}</Text></TouchableOpacity>; }
const styles = StyleSheet.create({ nav:{flexDirection:"row",backgroundColor:"rgba(14, 23, 48, 0.95)",borderRadius:22,paddingVertical:10,paddingHorizontal:4,marginBottom:10}, navButton:{flex:1,alignItems:"center"}, navText:{color:colors.muted,fontSize:10,marginTop:3}, navTextActive:{color:colors.primary,fontWeight:"bold"} });
