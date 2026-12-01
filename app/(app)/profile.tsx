import React, { useState } from "react";
import {
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { COLORS, FONT_SIZES, SPACING } from "../../src/constants/theme";
import { useAuth } from "../../src/context/AuthContext";
import { globalStyles } from "../../src/styles/globalStyles";

const AVATAR_SIZE = 72;

export default function ProfileScreen() {
  const { user, updateProfile, logout } = useAuth();
  const [username, setUsername] = useState(user ? user.username : "");
  const [email, setEmail] = useState(user ? user.email : "");
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [message, setMessage] = useState("");
  const [isError, setIsError] = useState(false);

  async function handleSave() {
    const result = await updateProfile(username, email, currentPassword, newPassword);

    if (result === "") {
      setMessage("Profile updated.");
      setIsError(false);
      setCurrentPassword("");
      setNewPassword("");
    } else {
      setMessage(result);
      setIsError(true);
    }
  }

  // The first letter of the username is shown in the circle.
  const firstLetter = user ? user.username.charAt(0).toUpperCase() : "?";

  return (
    <ScrollView style={styles.scroll}>
      <View style={styles.container}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>{firstLetter}</Text>
        </View>
        <Text style={globalStyles.title}>My Profile</Text>
        <Text style={globalStyles.subtitle}>Update your login details</Text>

        <View style={globalStyles.card}>
          {message !== "" && (
            <Text style={isError ? globalStyles.errorText : globalStyles.successText}>
              {message}
            </Text>
          )}

          <Text style={globalStyles.label}>Username</Text>
          <TextInput
            style={globalStyles.input}
            value={username}
            onChangeText={setUsername}
            autoCapitalize="none"
          />

          <Text style={globalStyles.label}>Email</Text>
          <TextInput
            style={globalStyles.input}
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
          />

          <Text style={globalStyles.label}>Current password (required to save)</Text>
          <TextInput
            style={globalStyles.input}
            value={currentPassword}
            onChangeText={setCurrentPassword}
            secureTextEntry={true}
          />

          <Text style={globalStyles.label}>New password (leave empty to keep it)</Text>
          <TextInput
            style={globalStyles.input}
            value={newPassword}
            onChangeText={setNewPassword}
            secureTextEntry={true}
          />

          <TouchableOpacity style={globalStyles.button} onPress={handleSave}>
            <Text style={globalStyles.buttonText}>Save Changes</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[globalStyles.button, { backgroundColor: COLORS.danger }]}
            onPress={logout}
          >
            <Text style={globalStyles.buttonText}>Logout</Text>
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  container: {
    flex: 1,
    flexDirection: "column",
    padding: SPACING.medium,
  },
  avatar: {
    width: AVATAR_SIZE,
    height: AVATAR_SIZE,
    borderRadius: AVATAR_SIZE / 2,
    backgroundColor: COLORS.primary,
    alignItems: "center",
    justifyContent: "center",
    alignSelf: "center",
    marginTop: SPACING.medium,
    marginBottom: SPACING.medium,
  },
  avatarText: {
    color: COLORS.white,
    fontSize: FONT_SIZES.title,
    fontWeight: "bold",
  },
});