import { useState } from 'react';
import { 
  ScrollView, 
  View, 
  Text, 
  Image, 
  StyleSheet 
} from 'react-native';

export default function App() {
  return (
    <ScrollView style={styles.container}>
      
      {/* Título Principal */}
      <Text style={styles.titulo}>🐶 Mundo dos Cachorros 🐶</Text>

      {/* Imagem Principal */}
      <Image
        source={{
          uri: 'https://doogspet.com/wp-content/uploads/shih-tzu.webp',
        }}
        style={styles.imagem}
      />

      {/* Seção 1 */}
      <View style={styles.card}>
        <Text style={styles.subtitulo}>❤️ Melhor amigo do homem</Text>
        <Text style={styles.texto}>
          Os cachorros são conhecidos por serem companheiros fiéis,
          carinhosos e muito inteligentes. Eles fazem parte da vida
          de milhões de pessoas no mundo todo.
        </Text>
      </View>

      {/* Seção 2 */}
      <View style={styles.card}>
        <Text style={styles.subtitulo}>🎾 Brincadeiras favoritas</Text>
        <Text style={styles.texto}>
          Muitos cachorros adoram brincar com bola, correr no parque
          e passear com seus donos. As brincadeiras ajudam na saúde
          e deixam os animais mais felizes.
        </Text>
      </View>

      {/* Seção 3 */}
      <View style={styles.card}>
        <Text style={styles.subtitulo}>🦴 Cuidados importantes</Text>
        <Text style={styles.texto}>
          Os cachorros precisam de alimentação saudável, água,
          exercícios e visitas ao veterinário. O carinho e a atenção
          também são essenciais para o bem-estar deles.
        </Text>
      </View>

      {/* Seção 4 Extra */}
      <View style={styles.card}>
        <Text style={styles.subtitulo}>🐕 Raças populares</Text>
        <Text style={styles.texto}>
          Algumas raças muito conhecidas são Labrador, Golden Retriever,
          Pug, Bulldog e Pastor Alemão. Cada raça possui características
          e personalidades diferentes.
        </Text>
      </View>

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF5E1',
  },

  titulo: {
    fontSize: 30,
    fontWeight: 'bold',
    textAlign: 'center',
    marginTop: 40,
    marginBottom: 20,
    color: '#8B4513',
  },

  imagem: {
    width: '90%',
    height: 220,
    alignSelf: 'center',
    borderRadius: 20,
    marginBottom: 20,
  },

  card: {
    backgroundColor: '#FFFFFF',
    marginHorizontal: 20,
    marginBottom: 20,
    padding: 15,
    borderRadius: 15,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 5,
  },

  subtitulo: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#D2691E',
  },

  texto: {
    fontSize: 16,
    lineHeight: 24,
    color: '#333',
    textAlign: 'justify',
  },
})
