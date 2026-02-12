import { StyleSheet, Text, TextInput, Touchable, TouchableOpacity, View } from 'react-native'
import React, { useState } from 'react'
import QRCode from 'react-native-qrcode-svg';
const generator = () => {
    const [inputValue, setInputValue] = useState("https://docs.expo.dev/")
    const [qrValue, setQrValue] = useState(inputValue)


    const handleInputChange = (text: string) => {
        setInputValue(text)
        setQrValue("")
    }

    const handleGenerateQrCode = () => {
        setQrValue(inputValue)
    }
  return (
    <View style={styles.container}>
          <TextInput style={styles.input} placeholder="Enter text to generate QR code"
              autoCapitalize='none' value={inputValue} onChangeText={handleInputChange} />
          <TouchableOpacity onPress={handleGenerateQrCode} style={{ backgroundColor: "blue", padding: 10, borderRadius: 5 }}>
              <Text style={{ color: "white" }}>Generate QR Code</Text>
          </TouchableOpacity>

          {
              qrValue ? (
                <QRCode value={qrValue} size={200} color='black' backgroundColor='white'/>
                ): null
          }
    </View>
  )
}

export default generator

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        padding: 20
    },
    input: {
        borderWidth: 1,
        borderColor: "gray",
        borderRadius: 5,
        height: 40,
        width: "100%",
        marginBottom: 10,
        paddingHorizontal: 10
    }


})