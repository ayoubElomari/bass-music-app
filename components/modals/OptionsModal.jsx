import { Modal, StyleSheet, Text, View, Pressable } from "react-native";
import { ThemeColors } from "../../constants/Colors";
import { DefaultTextStyle } from "../../constants/TextStyle";
import { useEffect, useState } from "react";

export default function OptionsModal({
  visible,
  onClose,
  title = "",
  children,
}) {
  return (
    <Modal transparent={true} animationType="slide" visible={visible}>
      <Pressable
        onPress={onClose}
        style={modalStyles.modalBackgroundBlur}
      ></Pressable>
      <View style={modalStyles.modalContainer}>
        <Text style={[DefaultTextStyle(18, "Medium"), modalStyles.modalHeader]}>
          {title}
        </Text>
        <View style={modalStyles.modalContentContainer}>{children}</View>
      </View>
    </Modal>
  );
}
const modalStyles = StyleSheet.create({
  modalBackgroundBlur: {
    width: "100%",
    height: "100%",
    backgroundColor: ThemeColors.glass.bgBlur,
  },
  modalContainer: {
    backgroundColor: ThemeColors.glass.modal,
    height: "80%",
    width: "100%",
    position: "absolute",
    bottom: 0,
    left: 0,
    borderTopRightRadius: 45,
    borderTopLeftRadius: 45,
    paddingTop: 35,
    paddingBottom: 20,
  },
  modalHeader: {
    paddingHorizontal: 30,
  },
});
