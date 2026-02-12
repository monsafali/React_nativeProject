import { Canvas, DiffRect, rect, rrect } from "@shopify/react-native-skia";
import { Platform, StyleSheet, useWindowDimensions } from "react-native";

export const Overlay = () => {
  const { width, height } = useWindowDimensions();
  const innerDimension = 300;

  const outer = rrect(rect(0, 0, width, height), 0, 0);

  const inner = rrect(
    rect(
      width / 2 - innerDimension / 2,
      height / 2 - innerDimension / 2,
      innerDimension,
      innerDimension,
    ),
    50,
    50,
  );

  return (
    <Canvas
      style={
        Platform.OS === "android" ? { flex: 1 } : StyleSheet.absoluteFillObject
      }
    >
      <DiffRect inner={inner} outer={outer} color="black" />
    </Canvas>
  );
};
