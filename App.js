import { useState, useEffect } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  ActivityIndicator,
  FlatList,
  StyleSheet,
  SafeAreaView,
} from "react-native";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

const COLORS = {
  primary: "#6C63FF",
  secondary: "#FF6584",
  background: "#F4F6FF",
  card: "#FFFFFF",
  text: "#2D2D2D",
  muted: "#8E8E93",
  border: "#E8E8F0",
};

function PrimaryButton({ title, onPress }) {
  return (
    <TouchableOpacity style={styles.button} onPress={onPress} activeOpacity={0.8}>
      <Text style={styles.buttonText}>{title}</Text>
    </TouchableOpacity>
  );
}

function SecondaryButton({ title, onPress }) {
  return (
    <TouchableOpacity style={styles.buttonOutline} onPress={onPress} activeOpacity={0.8}>
      <Text style={styles.buttonOutlineText}>{title}</Text>
    </TouchableOpacity>
  );
}

function HomeScreen({ navigation }) {
  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.screen}>
        <View style={styles.heroBox}>
          <Text style={styles.emoji}>🎬</Text>
          <Text style={styles.heroTitle}>CineApp</Text>
          <Text style={styles.heroSubtitle}>
            Descubra filmes clássicos em segundos
          </Text>
        </View>
        <PrimaryButton
          title="Explorar →"
          onPress={() => navigation.navigate("Details")}
        />
      </View>
    </SafeAreaView>
  );
}

function DetailsScreen({ navigation }) {
  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.screen}>
        <View style={styles.heroBox}>
          <Text style={styles.emoji}>🍿</Text>
          <Text style={styles.heroTitle}>Pronto?</Text>
          <Text style={styles.heroSubtitle}>
            Toque abaixo para carregar a lista de filmes direto da API
          </Text>
        </View>
        <PrimaryButton
          title="Ver filmes"
          onPress={() => navigation.navigate("Movies")}
        />
        <SecondaryButton title="← Voltar" onPress={() => navigation.goBack()} />
      </View>
    </SafeAreaView>
  );
}

function MoviesScreen({ navigation }) {
  const [isLoading, setLoading] = useState(true);
  const [data, setData] = useState([]);

  const getMovies = async () => {
    try {
      const response = await fetch("https://reactnative.dev/movies.json");
      const json = await response.json();
      setData(json.movies);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getMovies();
  }, []);

  const renderItem = ({ item, index }) => (
    <View style={[styles.movieCard, { borderLeftColor: index % 2 === 0 ? COLORS.primary : COLORS.secondary }]}>
      <Text style={styles.movieTitle}>{item.title}</Text>
      <Text style={styles.movieYear}>{item.releaseYear}</Text>
    </View>
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.screenList}>
        <Text style={styles.listHeader}>🎥 Filmes em cartaz</Text>

        {isLoading ? (
          <ActivityIndicator size="large" color={COLORS.primary} style={{ marginTop: 40 }} />
        ) : (
          <FlatList
            data={data}
            keyExtractor={(item) => item.id}
            renderItem={renderItem}
            contentContainerStyle={{ paddingBottom: 16 }}
          />
        )}

        <SecondaryButton title="← Voltar" onPress={() => navigation.goBack()} />
      </View>
    </SafeAreaView>
  );
}

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Home"
        screenOptions={{
          headerStyle: { backgroundColor: COLORS.primary },
          headerTintColor: "#fff",
          headerTitleStyle: { fontWeight: "bold" },
          contentStyle: { backgroundColor: COLORS.background },
        }}
      >
        <Stack.Screen name="Home" component={HomeScreen} options={{ title: "CineApp" }} />
        <Stack.Screen name="Details" component={DetailsScreen} options={{ title: "Detalhes" }} />
        <Stack.Screen name="Movies" component={MoviesScreen} options={{ title: "Lista de Filmes" }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  screen: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 24,
    gap: 12,
  },
  screenList: {
    flex: 1,
    padding: 16,
    gap: 12,
  },
  heroBox: {
    alignItems: "center",
    marginBottom: 24,
  },
  emoji: {
    fontSize: 64,
    marginBottom: 12,
  },
  heroTitle: {
    fontSize: 32,
    fontWeight: "bold",
    color: COLORS.text,
    marginBottom: 8,
  },
  heroSubtitle: {
    fontSize: 15,
    color: COLORS.muted,
    textAlign: "center",
    lineHeight: 22,
  },
  button: {
    backgroundColor: COLORS.primary,
    paddingVertical: 14,
    paddingHorizontal: 48,
    borderRadius: 14,
    width: "100%",
    alignItems: "center",
  },
  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "700",
  },
  buttonOutline: {
    borderWidth: 2,
    borderColor: COLORS.primary,
    paddingVertical: 13,
    paddingHorizontal: 48,
    borderRadius: 14,
    width: "100%",
    alignItems: "center",
  },
  buttonOutlineText: {
    color: COLORS.primary,
    fontSize: 16,
    fontWeight: "700",
  },
  listHeader: {
    fontSize: 22,
    fontWeight: "bold",
    color: COLORS.text,
    marginBottom: 8,
  },
  movieCard: {
    backgroundColor: COLORS.card,
    borderRadius: 12,
    padding: 16,
    marginBottom: 10,
    borderLeftWidth: 5,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 4,
    elevation: 2,
  },
  movieTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: COLORS.text,
  },
  movieYear: {
    fontSize: 13,
    color: COLORS.muted,
    marginTop: 2,
  },
});