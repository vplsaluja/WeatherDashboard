import { StyleSheet, View } from "react-native";
import SkeletonPlaceholder from "react-native-skeleton-placeholder";

const SkeletonLoader: React.FC = () => {
    return (
        <View style={styles.center}>
            <SkeletonPlaceholder borderRadius={8}>
                <SkeletonPlaceholder.Item alignItems="center">
                    <SkeletonPlaceholder.Item width={120} height={60} marginBottom={20} />
                    <SkeletonPlaceholder.Item width={180} height={20} marginBottom={10} />
                    <SkeletonPlaceholder.Item width={140} height={20} />
                </SkeletonPlaceholder.Item>
            </SkeletonPlaceholder>
        </View>
    );
}

export default SkeletonLoader;

const styles = StyleSheet.create({
    center: { flex: 1, justifyContent: "center", alignItems: "center" },
    temp: { fontSize: 48, fontWeight: "bold" },
    text: { fontSize: 18, marginTop: 5 },
})