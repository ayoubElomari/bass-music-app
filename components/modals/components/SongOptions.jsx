import { Modal, StyleSheet, Text, View, Pressable } from "react-native";
import { ThemeColors } from "../../../constants/Colors";
import { DefaultTextStyle } from "../../../constants/TextStyle";
import OptionsModal from "../OptionsModal";

export default function SongOptions({ visible, onClose }) {
  return (
    <OptionsModal title="Song Options" visible={visible} onClose={onClose}>
      <View>
        <View>
          <Pressable>
            <Text style={DefaultTextStyle()}>Play Now</Text>
          </Pressable>
          <View style={styles.verticalSeperator}></View>
          <Pressable>
            <Text style={DefaultTextStyle()}>Play Now</Text>
          </Pressable>
        </View>
        <View style={styles.horizantalSeperator}></View>
        <Pressable>
          <Text style={DefaultTextStyle()}>Add to playlist</Text>
        </Pressable>
        <View style={styles.horizantalSeperator}></View>
        <Pressable>
          <Text style={DefaultTextStyle()}>Download</Text>
        </Pressable>
      </View>
    </OptionsModal>
  );
}
const styles = StyleSheet.create({});
