import React, { useState, useEffect } from "react";
import {
    View,
    TextInput,
    TouchableOpacity,
    Image,
    ToastAndroid,
} from "react-native";
import { useDispatch, useSelector } from "react-redux";

import AppBaseView from "../../components/AppBaseView";
import LabelText from "../../components/LabelText";
import styles from "./styles";
import Colors from "../../theme";
import {
    icn_apple,
    icn_facebook,
    icn_google,
    img_logo,
} from "../../assets/assets";
import { isValidEmail } from "../../constant";
import { ActionLoginRequest } from "../../modules/loginModule/actions";
import { LOGIN } from "../../modules/loginModule/types";

const LoginScreen = () => {
    const dispatch = useDispatch();

    const { loading, data, error } = useSelector((state) => state.login);

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    useEffect(() => {
        if (data) {
            console.log("Hello World");
            console.log("Response:", data);
        }
    }, [data]);

    const handleLogin = () => {
        if (!email.trim()) {
            ToastAndroid.show("Email is required", ToastAndroid.SHORT);
            return;
        }

        if (!isValidEmail(email)) {
            ToastAndroid.show("Enter valid email", ToastAndroid.SHORT);
            return;
        }

        if (!password.trim()) {
            ToastAndroid.show("Password is required", ToastAndroid.SHORT);
            return;
        }


        var payload = {
            email: email,
            password: password
        }
        dispatch(ActionLoginRequest(LOGIN.LOGIN_REQUEST, payload))
    };


    const renderHeader = () => {
        return (
            <View style={styles.topContainer}>
                <LabelText style={styles.logoText}>Pliē</LabelText>
                <Image source={img_logo} style={{ width: 50, height: 50 }} />
            </View>
        );
    };


    const renderInputViews = () => {
        return (
            <>
                {/* Email */}
                <View style={styles.inputContainer}>
                    <LabelText>Email</LabelText>
                    <TextInput
                        placeholder="Enter Email"
                        style={styles.input}
                        value={email}
                        onChangeText={setEmail}
                    />
                </View>

                {/* Password */}
                <View style={styles.inputContainer}>
                    <LabelText>Password</LabelText>
                    <TextInput
                        placeholder="Enter Password"
                        secureTextEntry
                        style={styles.input}
                        value={password}
                        onChangeText={setPassword}
                    />
                </View>

                {/* Forgot Password */}
                <TouchableOpacity>
                    <LabelText style={styles.forgotText}>
                        Forgot Password?
                    </LabelText>
                </TouchableOpacity>

                {/* Sign In Button */}
                <TouchableOpacity style={styles.button} onPress={handleLogin}>
                    <LabelText color="secondary">Sign In</LabelText>
                </TouchableOpacity>

                {/* Sign Up */}
                <TouchableOpacity style={{ marginTop: 7 }}>
                    <LabelText style={{ textAlign: "center", marginTop: 10 }}>
                        Not a member?{" "}
                        <LabelText color="primary">Sign Up Here</LabelText>
                    </LabelText>
                </TouchableOpacity>
            </>
        );
    };


    const renderOrSignInView = () => {
        return (
            <>
                <View style={styles.dividerContainer}>
                    <View style={styles.line} />
                    <LabelText style={{ marginHorizontal: 10 }}>
                        or Sign In with
                    </LabelText>
                    <View style={styles.line} />
                </View>

                <View style={styles.socialContainer}>
                    <TouchableOpacity style={styles.socialBtn}>
                        <Image source={icn_google} style={styles.icon} />
                    </TouchableOpacity>

                    <TouchableOpacity style={styles.socialBtn}>
                        <Image source={icn_apple} style={styles.icon} />
                    </TouchableOpacity>

                    <TouchableOpacity style={styles.socialBtn}>
                        <Image source={icn_facebook} style={styles.icon} />
                    </TouchableOpacity>
                </View>
            </>
        );
    };

    return (
        <AppBaseView>
            {renderHeader()}

            <View style={styles.bottomContainer}>
                {renderInputViews()}
                {renderOrSignInView()}
            </View>
        </AppBaseView>
    );
};

export default LoginScreen;
