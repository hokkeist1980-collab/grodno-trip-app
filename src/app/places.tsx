import { Image, Linking, Platform, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Header } from "../components/Header";
import { BackHomeFab } from "../components/BackHomeFab";
import { TRIP } from "../data";
import { colors } from "../theme";

function openMap(lat: number, lng: number, label: string) {
  const encoded = encodeURIComponent(label);
  const url = Platform.select({
    ios: `maps:0,0?q=${encoded}@${lat},${lng}`,
    android: `geo:${lat},${lng}?q=${lat},${lng}(${encoded})`,
    default: `https://www.google.com/maps/search/?api=1&query=${lat},${lng}`,
  });
  Linking.openURL(url ?? `https://www.google.com/maps/search/?api=1&query=${lat},${lng}`);
}

export default function PlacesScreen() {
  return (
    <SafeAreaView style={styles.safe} edges={["top"]}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <Header />
        <Text style={styles.section}>???? ??????</Text>
        <Text style={styles.dateNote}>????????????????????? ??????: ????, ????, ?????? ? ???????.</Text>

        {TRIP.places.map((p) => (
          <View key={p.id} style={styles.card}>
            <Image source={{ uri: p.image }} style={styles.image} resizeMode="cover" />
            <View style={styles.body}>
              <View style={styles.top}>
                <Text style={styles.name}>{p.name}</Text>
                <Text style={styles.price}>{p.price}</Text>
              </View>
              <Text style={styles.meta}>{p.addr}</Text>
              <Text style={styles.note}>{p.desc}</Text>

              <View style={styles.actions}>
                {p.tel ? (
                  <Pressable
                    onPress={() => Linking.openURL(`tel:${p.tel}`)}
                    style={({ pressed }) => [styles.callBtn, pressed && styles.pressed]}
                    hitSlop={8}
                  >
                    <Text style={styles.callBtnText}>?????????</Text>
                    <Text style={styles.callBtnSub}>{p.tel}</Text>
                  </Pressable>
                ) : null}
                <Pressable
                  onPress={() => openMap(p.lat, p.lng, p.name)}
                  style={({ pressed }) => [styles.mapBtn, !p.tel && styles.mapBtnFull, pressed && styles.pressed]}
                  hitSlop={8}
                >
                  <Text style={styles.mapBtnText}>??????????</Text>
                  <Text style={styles.mapBtnSub}>??????? ?? ?????</Text>
                </Pressable>
              </View>
            </View>
          </View>
        ))}
      </ScrollView>
      <BackHomeFab />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.bg },
  content: { paddingHorizontal: 16, paddingBottom: 28 },
  section: { color: colors.muted, fontSize: 11, letterSpacing: 1, fontWeight: "700", marginBottom: 6 },
  dateNote: { color: "#8aa294", fontSize: 12, marginBottom: 12 },
  card: {
    backgroundColor: colors.card,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: colors.line,
    borderRadius: 18,
    marginBottom: 12,
    overflow: "hidden",
  },
  image: { width: "100%", height: 180, backgroundColor: colors.card2 },
  body: { padding: 14 },
  top: { flexDirection: "row", justifyContent: "space-between", alignItems: "flex-start", gap: 10 },
  name: { color: colors.text, fontSize: 16, fontWeight: "700", flex: 1 },
  price: { color: colors.gold, fontSize: 14, fontWeight: "800", textAlign: "right" },
  meta: { color: colors.muted, fontSize: 12, marginTop: 4 },
  note: { color: "#8aa294", fontSize: 12, marginTop: 6, lineHeight: 17 },
  actions: { flexDirection: "row", gap: 8, marginTop: 12 },
  callBtn: {
    flex: 1,
    backgroundColor: colors.gold,
    borderRadius: 12,
    paddingVertical: 10,
    paddingHorizontal: 10,
  },
  mapBtn: {
    flex: 1,
    backgroundColor: "rgba(216,178,106,0.14)",
    borderWidth: 1,
    borderColor: "rgba(216,178,106,0.45)",
    borderRadius: 12,
    paddingVertical: 10,
    paddingHorizontal: 10,
  },
  mapBtnFull: { flex: 1 },
  pressed: { opacity: 0.88, transform: [{ scale: 0.995 }] },
  callBtnText: { color: colors.onGold, fontSize: 13, fontWeight: "800" },
  callBtnSub: { color: "rgba(16,35,28,0.75)", fontSize: 11, fontWeight: "600", marginTop: 2 },
  mapBtnText: { color: colors.gold, fontSize: 13, fontWeight: "800" },
  mapBtnSub: { color: colors.muted, fontSize: 11, fontWeight: "600", marginTop: 2 },
});
