import React, { useState } from "react";
import { ImageBackground, SafeAreaView, StyleSheet } from "react-native";
import { StatusBar } from "expo-status-bar";

import Header from "./components/Header";
import BottomNavigation from "./components/BottomNavigation";
import HomeScreen from "./screens/HomeScreen";
import SportsScreen from "./screens/SportsScreen";
import AnalysisScreen from "./screens/AnalysisScreen";
import ComboScreen from "./screens/ComboScreen";
import RankingScreen from "./screens/RankingScreen";
import PremiumScreen from "./screens/PremiumScreen";
import { PRONOS } from "./data/pronos";

export default function App() {
  const [screen, setScreen] = useState("home");
  const [selectedSport, setSelectedSport] = useState("Tous");
  const [selectedProno, setSelectedProno] = useState(null);
  const [combo, setCombo] = useState([]);
  const [score, setScore] = useState(0);

  const filteredPronos = selectedSport === "Tous" ? PRONOS : PRONOS.filter((p) => p.sport === selectedSport);

  const openAnalysis = (item) => { setSelectedProno(item); setScreen("analysis"); };

  const addCombo = (item) => {
    if (!combo.find((p) => p.match === item.match)) setCombo([...combo, item]);
  };

  const generateSmartCombo = () => {
    const smartPicks = PRONOS.filter((p) => p.confiance >= 70 && p.risque !== "Élevé")
      .sort((a, b) => b.confiance - a.confiance)
      .slice(0, 3);
    setCombo(smartPicks);
    setScreen("combo");
  };

  const validateCombo = () => {
    const total = combo.reduce((sum, p) => sum + p.points, 0);
    setScore(score + total);
    setCombo([]);
  };

  return (
    <ImageBackground source={require("./assets/background.png")} style={styles.background} resizeMode="cover">
      <SafeAreaView style={styles.overlay}>
        <StatusBar style="light" />
        <Header score={score} />

        {screen === "home" && <HomeScreen pronos={filteredPronos} onAnalysis={openAnalysis} onAddCombo={addCombo} onSmartCombo={generateSmartCombo} />}
        {screen === "sports" && <SportsScreen selectedSport={selectedSport} setSelectedSport={setSelectedSport} goHome={() => setScreen("home")} />}
        {screen === "analysis" && selectedProno && <AnalysisScreen prono={selectedProno} goBack={() => setScreen("home")} onAddCombo={addCombo} />}
        {screen === "combo" && <ComboScreen combo={combo} validateCombo={validateCombo} />}
        {screen === "ranking" && <RankingScreen score={score} />}
        {screen === "premium" && <PremiumScreen />}

        <BottomNavigation screen={screen} setScreen={setScreen} />
      </SafeAreaView>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: { flex: 1 },
  overlay: { flex: 1, backgroundColor: "rgba(5,10,24,0.78)", paddingTop: 45, paddingHorizontal: 16 }
});
