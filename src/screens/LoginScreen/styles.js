import { StyleSheet } from "react-native";
import Colors from "../../theme";

const styles = StyleSheet.create({
    topContainer: {
        flex: 1,
        marginHorizontal: -16,
        backgroundColor: Colors.background,
        justifyContent: "center",
        alignItems: "center",
    },

    logoText: {
        fontSize: 40,
        marginBottom: 20,
    },

    bottomContainer: {
        flex: 2,
        paddingHorizontal: 46,
        paddingTop: 20,
        backgroundColor: Colors.secondary,
        marginHorizontal: -16
    },

    inputContainer: {
        marginBottom: 15,
        elevation: 10
    },

    input: {
        borderWidth: 1,
        borderColor: Colors.background,
        borderRadius: 8,
        padding: 12,
        backgroundColor: Colors.secondary,
        marginTop: 5,
        elevation: 5,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 }, // 👈 only bottom shadow
        shadowOpacity: 0.2,
        shadowRadius: 4,
    },

    forgotText: {
        textAlign: "right",
        marginTop: 5,
        color: Colors.text,
    },

    button: {
        backgroundColor: "#2ecc71",
        padding: 14,
        borderRadius: 8,
        alignItems: "center",
        marginTop: 20,
    },

    buttonText: {
        color: Colors.secondary,
    },

    dividerContainer: {
        flexDirection: "row",
        alignItems: "center",
        marginVertical: 20,
    },

    line: {
        flex: 1,
        height: 1,
        backgroundColor: Colors.text,
        opacity: 0.2,
    },

    socialContainer: {
        flexDirection: "row",
        justifyContent: "space-evenly",
        marginTop: 10,
    },

    socialBtn: {
        width: 50,
        height: 50,
        borderRadius: 8,
        backgroundColor: Colors.background,
        justifyContent: "center",
        alignItems: "center",
    },
    icon: {
        width: 56,
        height: 56
    }
});

export default styles;
