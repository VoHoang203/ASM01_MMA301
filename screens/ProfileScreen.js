import React, { useState, useContext } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  Modal,
  Pressable,
  Platform,
} from "react-native";
import {cameraActiveXml } from "../assets/icons/navIcon";
import { Ionicons } from "@expo/vector-icons";
import { AuthContext } from "../contexts/AuthContext";
import { SvgXml } from "react-native-svg";
export default function ProfileScreen({ navigation }) {
  const { logout, user } = useContext(AuthContext);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const displayName = user?.name || "User";
  const username = user?.username || "KHANGPQ3";
  const subtitle = user?.dept || "BM SE";
  return (
    <View style={{ flex: 1, backgroundColor: "#fff" }}>
      {/* Banner + Avatar */}
      <View style={styles.header}>
        <View style={styles.bannerCard} />
        <View style={styles.avatarWrap}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>
              {user?.name?.charAt(0) ?? "U"}
            </Text>
            <View style={styles.cameraIcon}>
                <SvgXml xml={cameraActiveXml} width={16} height={16} color="#fff"/>
            </View>
          </View>
          <Text style={styles.name}>
            {displayName} <Text style={styles.username}>({username})</Text>
          </Text>
          <Text style={styles.subtitle}>({subtitle})</Text>
        </View>
      </View>
      {/* Menu Items */}
      {/* Menu */}
      <View style={{ marginTop: 8 }}>
        <MenuItem
          icon="person-circle-outline"
          label="My Profile"
          onPress={() => navigation.navigate("PersonalInfo")}
        />
        <MenuItem
          icon="settings-outline"
          label="Settings"
          onPress={() => navigation.navigate("Settings")}
        />
        <MenuItem
          icon="help-buoy-outline"
          label="Support"
          onPress={() => navigation.navigate("Help")}
        />
        <MenuItem
          icon="help-circle-outline"
          label="FAQ"
          onPress={() => navigation.navigate("FAQ")}
        />

        <MenuItem
          icon="shield-checkmark-outline"
          label="Admin"
          onPress={() => navigation.navigate("Admin")}
        />

        <MenuItem
          icon="log-out-outline"
          label="Logout"
          onPress={logout}
          danger
        />
      </View>

      {/* (Tuỳ chọn) nút Xoá tài khoản như ảnh 1 – để trong More/Settings nếu muốn */}
      {/* <TouchableOpacity
        style={[styles.menuItem, { marginTop: 8 }]}
        onPress={() => setShowDeleteModal(true)}
      >
        <Ionicons name="trash-outline" size={22} color="#E53935" />
        <Text style={[styles.menuLabel, { color: "#E53935" }]}>
          Delete Account
        </Text>
        <Ionicons
          name="chevron-forward"
          size={18}
          color="#9E9E9E"
          style={{ marginLeft: "auto" }}
        />
      </TouchableOpacity> */}
      {/* Version footer */}
      <View style={styles.footerWrap}>
        <View style={styles.footerDivider} />
        <Text style={styles.footerLine}>myFPT Version 5.9.10</Text>
        <Text style={styles.footerLine}>Copyright @ FPT Software 2021</Text>
      </View>

      {/* Delete Account Modal */}
      <Modal
        visible={showDeleteModal}
        transparent
        animationType="fade"
        onRequestClose={() => setShowDeleteModal(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Ionicons name="help-circle" size={60} color="#fbc02d" />
            <Text style={styles.modalTitle}>Xác nhận</Text>
            <Text style={styles.modalMessage}>
              Sau khi xóa tài khoản, ứng dụng sẽ xóa toàn bộ thông tin cá nhân
              của bạn.
            </Text>

            <View style={styles.modalActions}>
              <Pressable
                style={[styles.modalBtn, { backgroundColor: "#E3F2FD" }]}
                onPress={() => setShowDeleteModal(false)}
              >
                <Text style={{ color: "#1976D2", fontWeight: "700" }}>HỦY</Text>
              </Pressable>
              <Pressable
                style={[styles.modalBtn, { backgroundColor: "#1976D2" }]}
                onPress={() => {
                  setShowDeleteModal(false);
                  logout(); // hoặc xử lý xoá
                }}
              >
                <Text style={{ color: "#fff", fontWeight: "700" }}>
                  CHẤP NHẬN
                </Text>
              </Pressable>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

function MenuItem({ icon, label, onPress, color }) {
  return (
    <TouchableOpacity style={styles.menuItem} onPress={onPress}>
      <Ionicons name={icon} size={22} color={color || "#1976D2"} />
      <Text style={[styles.menuLabel, color && { color }]}>{label}</Text>
      <Ionicons
        name="chevron-forward"
        size={18}
        color="#9E9E9E"
        style={{ marginLeft: "auto" }}
      />
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  header: {
    paddingTop: 12,
    paddingHorizontal: 16,
  },
  bannerCard: {
    height: 120,
    backgroundColor: "#1c6fe4ff",
    borderRadius: 16,
    ...Platform.select({
      ios: {
        shadowColor: "#000",
        shadowOpacity: 0.1,
        shadowRadius: 10,
        shadowOffset: { width: 0, height: 6 },
      },
      android: { elevation: 3 },
    }),
  },
  avatarWrap: {
    alignItems: "center",
    marginTop: -40,
    marginBottom: 8,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: "#61abf5ff",
    alignItems: "center",
    justifyContent: "center",
    position: "relative",
  },
  avatarText: { color: "#035bb3ff", fontSize: 28, fontWeight: "bold" },
  cameraIcon: {
    position: "absolute",
    bottom: 0,
    right: 0,
    backgroundColor: "#1976D2",
    borderRadius: 12,
    padding: 4,
  },
  name: { fontSize: 18, fontWeight: "700", color: "#222", marginTop: 8 },
  menuItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 14,
    paddingHorizontal: 16,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: "#e0e0e0",
  },
  menuLabel: { marginLeft: 12, fontSize: 16, fontWeight: "600", color: "#222" },
  ooterWrap: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 8,
    alignItems: "center",
    paddingTop: 8,
  },
  footerDivider: {
    width: "86%",
    height: StyleSheet.hairlineWidth,
    backgroundColor: "#E5E7EB",
    marginBottom: 8,
  },
  footerLine: {
    fontSize: 12,
    color: "#9CA3AF",
    lineHeight: 16,
    textAlign: "center",
    fontWeight: "600",
  },

  // Modal
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.4)",
    justifyContent: "center",
    alignItems: "center",
  },
  modalContent: {
    width: "80%",
    backgroundColor: "#fff",
    borderRadius: 14,
    padding: 20,
    alignItems: "center",
  },
  modalTitle: { fontSize: 18, fontWeight: "700", marginVertical: 8 },
  modalMessage: {
    fontSize: 14,
    color: "#555",
    textAlign: "center",
    marginVertical: 8,
  },
  modalActions: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 18,
    width: "100%",
  },
  modalBtn: {
    flex: 1,
    alignItems: "center",
    paddingVertical: 10,
    borderRadius: 6,
    marginHorizontal: 4,
  },
});
