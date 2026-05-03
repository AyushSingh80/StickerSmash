import { ImageSourcePropType, StyleSheet } from "react-native";
import { Image } from "expo-image";

type props = {
    imgSource : ImageSourcePropType;
    selectedImage?: string;
}

export default function ImageViewer({imgSource, selectedImage}:props) {
  const imageSource = selectedImage? {uri:selectedImage}: imgSource;
  return <Image source={imageSource} style={styles.image} />
      
}
const styles = StyleSheet.create({
  image: {
    width: 400,
    height: 600,
    borderRadius: 18,
  },
});
