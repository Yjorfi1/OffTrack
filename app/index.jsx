import { ImageBackground, Pressable, Text, TextInput, View, StyleSheet } from 'react-native'


export default function App() {
  return (
    
    <View style={{ flex: 1 }}>
        <ImageBackground 
          source={require('../assets/images/background.png')} 
          style={styles.backgroundImage}
          resizeMode='cover'
        >

    <View style={{
      flex: 1,
      justifyContent: 'flex-end',
      alignItems: 'center',
      paddingBottom: 50,
      gap: 15

    }}>
<img src={require('../assets/images/image.png')} style={{width: 180, height: 50, top: 60, left: 20, position: 'absolute'}}/>
<TextInput style={styles.textInput} placeholder='Email address' />
<TextInput style={styles.textInput} placeholder='Password'/>
<TextInput style={styles.textInput} placeholder='Confirm password'/>


<Pressable onPress={() => alert('Geklikt!')} style={{ width: 300 }}>
  <Text style={{ 
    backgroundColor: "black",
    padding: 20, 
    color: 'white',
    borderRadius: 50,
    textAlign: 'center',
    fontSize: 18,
    fontWeight: 'bold'
  }}>
    CREATE ACCOUNT
  </Text>
</Pressable>
<Pressable onPress={() => alert('Geklikt!')} style={{ width: 300 }}>
  <Text style={{ 
    padding: 20, 
    color: 'black',
    borderRadius: 50,
    textAlign: 'center',
    fontSize: 16,
    fontWeight: 'bold'
  }}>
    Already have an account? Sign in
  </Text>
</Pressable>

</View>
</ImageBackground>



    </View>
  )
}
const styles = StyleSheet.create({
backgroundImage: {
    flex: 1, 
    width: '100%'
},
textInput: {padding: 20, 
    borderRadius: 50, 
    width: 300, 
    backgroundColor: 'white', 
    color: 'black',
    opacity: '85%'  }
})