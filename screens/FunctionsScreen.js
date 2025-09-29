// screens/FunctionsScreen.js
import React, { useMemo, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  SectionList,
  TextInput,
  TouchableOpacity,
} from "react-native";
import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";

export default function FunctionsScreen() {
  const [q, setQ] = useState("");

  
  const sections = useMemo(
    () => [
      {
        title: "WORK",
        data: [
          {
            key: "approve",
            icon: { lib: "mci", name: "clipboard-check-outline" },
            title: "Approve Now",
            subtitle:
              "Notify managers of pending requests and allow managers to approve/reject requests from internal tools",
          },
          {
            key: "reward",
            icon: { lib: "mci", name: "gift-outline" },
            title: "Reward",
            subtitle:
              "Send colleagues a thank you note or reward Gold for exceptional contribution",
          },
          {
            key: "discipline",
            icon: { lib: "mci", name: "account-alert-outline" },
            title: "Discipline",
            subtitle:
              "Send a discipline warning to subordinates for violation of codes of conduct",
          },
          {
            key: "learning",
            icon: { lib: "mci", name: "school-outline" },
            title: "Learning",
            subtitle:
              "View a list of mandatory, registered and suggested learning courses; check-in and send feedback for each course",
          },
          {
            key: "tasks",
            icon: { lib: "ion", name: "checkbox-outline" },
            title: "My Tasks",
            subtitle: "Your tasks and approvals",
          },
        ],
      },
      {
        title: "UTILITIES",
        data: [
          {
            key: "care",
            icon: { lib: "mci", name: "medical-bag" },
            title: "FPT Care",
            subtitle: "FPT Care",
          },
          {
            key: "events",
            icon: { lib: "ion", name: "calendar-outline" },
            title: "Events",
            subtitle:
              "Register, check-in, check-out, send feedback to company events and programs",
          },
          {
            key: "survey",
            icon: { lib: "mci", name: "poll" },
            title: "Survey",
            subtitle:
              "Conduct and collect responses for company-wide or department-wide surveys",
          },
          {
            key: "dating",
            icon: { lib: "ion", name: "heart-outline" },
            title: "FPT Dating",
            subtitle: "Dating feature.",
          },
          {
            key: "payslip",
            icon: { lib: "mci", name: "file-document-outline" },
            title: "Payslip",
            subtitle: "Payslip",
          },
          {
            key: "birthday",
            icon: { lib: "ion", name: "gift-outline" },
            title: "Birthday",
            subtitle:
              "Your birthday is a special moment. We’re very happy to send the best wishes for you. Colleagues can send you birthday wishes on myFPT.",
          },
        ],
      },
      {
        title: "NEWS",
        data: [
          {
            key: "news",
            icon: { lib: "ion", name: "newspaper-outline" },
            title: "News",
            subtitle:
              "A collection of latest news and notable events around the company",
          },
          {
            key: "star",
            icon: { lib: "mci", name: "medal-outline" },
            title: "Star Ave",
            subtitle:
              "Recognise notable achievements within a business unit or within FPT",
          },
        ],
      },
      {
        title: "WIKI",
        data: [
          {
            key: "employee",
            icon: { lib: "ion", name: "people-outline" },
            title: "Employee Info",
            subtitle:
              "Basic, non-confidential employee information (name, gender, department, etc.)",
          },
        ],
      },
      {
        title: "GAME",
        data: [
          {
            key: "game",
            icon: { lib: "ion", name: "game-controller-outline" },
            title: "Game",
            subtitle: "Community-engaging games with Gold as rewards",
          },
        ],
      },
    ],
    []
  );

  // --- Simple search (tuỳ chọn) ---
  const filtered = useMemo(() => {
    const s = q.trim().toLowerCase();
    if (!s) return sections;
    return sections
      .map((sec) => ({
        ...sec,
        data: sec.data.filter(
          (d) =>
            d.title.toLowerCase().includes(s) ||
            d.subtitle.toLowerCase().includes(s)
        ),
      }))
      .filter((sec) => sec.data.length > 0);
  }, [q, sections]);

  return (
    <View style={styles.container}>
      {/* search bar giống mẫu */}
      <View style={styles.searchWrap}>
        
        <Ionicons name="search-outline" size={18} color="#9AA3AF" />
        <TextInput
          placeholder="Type feature's name"
          placeholderTextColor="#9AA3AF"
          style={styles.searchInput}
          value={q}
          onChangeText={setQ}
        />
        <Ionicons name="grid-outline" size={18} color="#9AA3AF" />
      </View>

      <Text style={styles.h1}>All Apps</Text>

      <SectionList
        sections={filtered}
        keyExtractor={(item) => item.key}
        renderSectionHeader={({ section: { title } }) => (
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>{title}</Text>
          </View>
        )}
        renderItem={({ item }) => <Row item={item} />}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
        stickySectionHeadersEnabled={false}
        contentContainerStyle={{ paddingBottom: 24 }}
      />
    </View>
  );
}

function Row({ item }) {
  const LeftIcon = item.icon?.lib === "mci" ? MaterialCommunityIcons : Ionicons;
  return (
    <TouchableOpacity activeOpacity={0.7}>
      <View style={styles.row}>
        <View style={styles.iconWrap}>
          <LeftIcon name={item.icon?.name} size={24} color="#1E88E5" />
        </View>
        <View style={{ flex: 1 }}>
          <Text numberOfLines={1} style={styles.rowTitle}>
            {item.title}
          </Text>
          <Text numberOfLines={2} style={styles.rowSub}>
            {item.subtitle}
          </Text>
        </View>
        <Ionicons name="chevron-forward" size={20} color="#9E9E9E" />
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff", paddingHorizontal: 16 },
  searchWrap: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F3F4F6",
    borderRadius: 10,
    paddingHorizontal: 10,
    height: 38,
    marginTop: 10,
  },
  searchInput: { flex: 1, paddingHorizontal: 8, fontSize: 14, color: "#111827" },
  h1: { fontSize: 22, fontWeight: "800", marginTop: 12, marginBottom: 8 },

  sectionHeader: { backgroundColor: "#fff", paddingTop: 14, paddingBottom: 6 },
  sectionTitle: {
    backgroundColor: "#F1F1F1",
    color: "#6B7280",
    fontSize: 12,
    fontWeight: "800",
    paddingVertical: 6,
    paddingHorizontal: 10,
    letterSpacing: 0.4,
  },

  row: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 12,
    paddingRight: 6,
  },
  iconWrap: {
    width: 44,
    height: 44,
    marginRight: 12,
    borderRadius: 12,
    backgroundColor: "#E9F3FF",
    alignItems: "center",
    justifyContent: "center",
  },
  rowTitle: { fontSize: 15, fontWeight: "700", color: "#0F172A" },
  rowSub: { marginTop: 2, fontSize: 12, color: "#6B7280" },
  separator: {
    height: StyleSheet.hairlineWidth,
    backgroundColor: "#ececec99",
    marginLeft: 68, // chừa chỗ icon để line thẳng
  },
});
