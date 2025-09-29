import React, { useContext } from "react";
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
  Platform,
  ScrollView,
} from "react-native";
import { AuthContext } from "../contexts/AuthContext";
import { Ionicons } from "@expo/vector-icons";
import { SafeAreaView } from "react-native-safe-area-context";
const ILLU =
  "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?q=80&w=1200&auto=format&fit=crop"; // minh hoạ tạm

export default function LoginScreen() {
  const { login } = useContext(AuthContext);

  const handleQuickLogin = () => {
    // GIẢ LẬP backend: đúng với AuthContext bạn đã set "hoang/123"
    const ok = login("Hoang", "123");
    if (!ok) alert("Sai tài khoản hoặc mật khẩu!");
  };

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="dark-content" />
      <ScrollView
        contentContainerStyle={{ flexGrow: 1 }}
        bounces={false}
        showsVerticalScrollIndicator={false}
      >
        {/* Header trợ giúp */}
        <View style={styles.topBar}>
          <View style={{ width: 48 }} />
          <View style={styles.fptLogo}>
            <Text style={styles.fptText}>FPT</Text>
          </View>
          <TouchableOpacity
            hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
          >
            <Text style={styles.help}>Giúp đỡ</Text>
          </TouchableOpacity>
        </View>

        {/* Banner minh hoạ */}
        <View style={styles.bannerWrap}>
          <Image
            source={{ uri: ILLU }}
            style={styles.banner}
            resizeMode="cover"
          />
          <View style={styles.dots}>
            <View style={[styles.dot, styles.dotActive]} />
            <View style={styles.dot} />
            <View style={styles.dot} />
          </View>
        </View>

        {/* Chào mừng */}
        <View style={styles.body}>
          <Text style={styles.hi}>Xin chào,</Text>
          <Text style={styles.sub}>
            Vui lòng đăng nhập để sử dụng ứng dụng{" "}
            <Text style={{ fontWeight: "700" }}>myFPT</Text>
          </Text>

          {/* Nút chính: Đăng nhập tài khoản FPT */}
          <TouchableOpacity
            style={styles.primaryBtn}
            onPress={handleQuickLogin}
          >
            <Text style={styles.primaryText}>Đăng nhập với tài khoản FPT</Text>
          </TouchableOpacity>

          {/* Nút phụ: Dành cho nhân viên mới */}
          <TouchableOpacity
            style={styles.outlineBtn}
            onPress={() => alert("Dành cho nhân viên mới")}
          >
            <Text style={styles.outlineText}>
              Đăng nhập dành cho nhân viên mới
            </Text>
          </TouchableOpacity>

          {/* Đăng nhập mạng xã hội */}
          <View style={styles.socialRow}>
            <TouchableOpacity
              style={styles.circleBtn}
              onPress={() => alert("Google sign-in (mock)")}
            >
              <Ionicons name="logo-google" size={26} />
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.circleBtn}
              onPress={() => alert("Apple sign-in (mock)")}
            >
              <Ionicons name="logo-apple" size={28} />
            </TouchableOpacity>
          </View>

          {/* Footer phiên bản */}
          <Text style={styles.version}>
            Phiên bản myFPT 5.9.19{"\n"}Bản quyền thuộc FPT Software 2021
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const BLUE = "#1976D2";

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#fff" },

  topBar: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingTop: Platform.OS === "android" ? 8 : 0,
  },
  fptLogo: {
    paddingVertical: 6,
    paddingHorizontal: 10,
    borderRadius: 10,
    backgroundColor: "#F3F7FF",
  },
  fptText: { fontWeight: "800", letterSpacing: 2, color: BLUE },
  help: { color: BLUE, fontWeight: "600" },

  bannerWrap: { marginTop: 8, paddingHorizontal: 16 },
  banner: {
    height: 220,
    width: "100%",
    borderRadius: 16,
    backgroundColor: "#EAF3FF",
  },
  dots: {
    flexDirection: "row",
    alignSelf: "center",
    marginTop: 10,
    gap: 6,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 8,
    backgroundColor: "#D9E3F0",
  },
  dotActive: { backgroundColor: "#90CAF9" },

  body: { paddingHorizontal: 16, paddingBottom: 24 },

  hi: { fontSize: 28, fontWeight: "800", marginTop: 8 },
  sub: { color: "#636B74", marginTop: 6, marginBottom: 18, lineHeight: 20 },

  primaryBtn: {
    backgroundColor: BLUE,
    height: 52,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 6,
  },
  primaryText: { color: "#fff", fontSize: 16, fontWeight: "700" },

  outlineBtn: {
    height: 52,
    borderRadius: 10,
    borderWidth: 1.5,
    borderColor: "#D0D7E2",
    alignItems: "center",
    justifyContent: "center",
    marginTop: 12,
  },
  outlineText: { color: "#0F172A", fontSize: 16, fontWeight: "700" },

  socialRow: {
    flexDirection: "row",
    justifyContent: "center",
    marginTop: 22,
    gap: 26,
  },
  circleBtn: {
    width: 54,
    height: 54,
    borderRadius: 27,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#F5F7FA",
    borderWidth: 1,
    borderColor: "#E5EAF1",
  },

  version: {
    textAlign: "center",
    color: "#9AA3AF",
    marginTop: 26,
    lineHeight: 18,
  },
});
