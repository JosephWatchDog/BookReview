import React from "react";
import { SafeAreaView, View, Text, TextInput, Pressable, ScrollView, StyleSheet } from "react-native";

const books = [
  ["The Midnight Library", "Matt Haig", "4.2"],
  ["Tomorrow, and Tomorrow, and Tomorrow", "Gabrielle Zevin", "4.4"],
  ["Project Hail Mary", "Andy Weir", "4.6"],
];

export default function App() {
  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.logo}>Bookly</Text>
        <Text style={styles.kicker}>YOUR NEXT GREAT READ</Text>
        <Text style={styles.title}>Discover books worth talking about.</Text>
        <Text style={styles.subtitle}>Rate, review and track your reading.</Text>

        <View style={styles.search}>
          <TextInput style={styles.input} placeholder="Search books..." />
          <Pressable style={styles.searchButton}><Text>Search</Text></Pressable>
        </View>

        <Text style={styles.heading}>Popular this week</Text>
        {books.map(([title, author, rating]) => (
          <View style={styles.card} key={title}>
            <View style={styles.cover}><Text style={styles.coverText}>{title[0]}</Text></View>
            <View style={{ flex: 1 }}>
              <Text style={styles.bookTitle}>{title}</Text>
              <Text style={styles.author}>{author}</Text>
              <Text style={styles.rating}>★ {rating}</Text>
              <Pressable style={styles.reviewButton}><Text>Read reviews</Text></Pressable>
            </View>
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe:{flex:1,backgroundColor:"#f8f7f3"},
  container:{padding:22,paddingBottom:40},
  logo:{fontSize:26,fontWeight:"800",marginBottom:35},
  kicker:{fontSize:11,letterSpacing:2,color:"#817c69",fontWeight:"700"},
  title:{fontSize:42,lineHeight:44,fontWeight:"800",marginTop:12},
  subtitle:{fontSize:17,color:"#666",marginTop:14},
  search:{flexDirection:"row",marginTop:25,marginBottom:35},
  input:{flex:1,backgroundColor:"#fff",padding:15,borderTopLeftRadius:12,borderBottomLeftRadius:12,fontSize:16},
  searchButton:{padding:15,backgroundColor:"#ddd6c6",borderTopRightRadius:12,borderBottomRightRadius:12},
  heading:{fontSize:23,fontWeight:"800",marginBottom:16},
  card:{backgroundColor:"#fff",borderRadius:18,padding:14,marginBottom:14,flexDirection:"row",gap:15},
  cover:{width:100,height:145,borderRadius:12,backgroundColor:"#ddd6c6",alignItems:"center",justifyContent:"center"},
  coverText:{fontSize:42,fontWeight:"800"},
  bookTitle:{fontSize:18,fontWeight:"800",marginTop:3},
  author:{color:"#666",marginTop:6},
  rating:{fontWeight:"700",marginTop:10},
  reviewButton:{alignSelf:"flex-start",backgroundColor:"#eeeae0",padding:9,borderRadius:9,marginTop:10}
});