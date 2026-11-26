
import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  StatusBar
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';

export default function Home({ navigation }) {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#F4F7FC" />

      <View style={styles.content}>

        <View style={styles.iconContainer}>
          <Ionicons name="school" size={55} color="#FFFFFF" />
        </View>

        <Text style={styles.title}>Quiz de Informática</Text>

        <Text style={styles.subtitle}>
          Teste seus conhecimentos e descubra
          quanto você sabe sobre tecnologia!
        </Text>

        <View style={styles.card}>
          <View style={styles.info}>
            <Ionicons name="help-circle" size={23} color="#2563EB" />
            <Text style={styles.infoText}>10 perguntas</Text>
          </View>

          <View style={styles.info}>
            <Ionicons name="time" size={23} color="#2563EB" />
            <Text style={styles.infoText}>Sem limite de tempo</Text>
          </View>

          <View style={styles.info}>
            <Ionicons name="trophy" size={23} color="#2563EB" />
            <Text style={styles.infoText}>Vale até 10 pontos</Text>
          </View>
        </View>

        <TouchableOpacity
          style={styles.button}
          activeOpacity={0.8}
          onPress={() => navigation.navigate('P1')}
        >
          <Text style={styles.buttonText}>Começar quiz</Text>
          <Ionicons name="arrow-forward" size={22} color="#FFFFFF" />
        </TouchableOpacity>

        <Text style={styles.footer}>
          Boa sorte! Você consegue!
        </Text>

      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F4F7FC',
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 25,
  },
  iconContainer: {
    width: 110,
    height: 110,
    borderRadius: 30,
    backgroundColor: '#2563EB',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 25,
  },
  title: {
    fontSize: 29,
    fontWeight: 'bold',
    color: '#172554',
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    color: '#64748B',
    textAlign: 'center',
    marginTop: 12,
    lineHeight: 24,
  },
  card: {
    backgroundColor: '#FFFFFF',
    width: '100%',
    padding: 22,
    borderRadius: 20,
    marginTop: 35,
    marginBottom: 30,
    elevation: 4,
    shadowColor: '#000',
    shadowOpacity: 0.07,
    shadowRadius: 10,
  },
  info: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 9,
    gap: 12,
  },
  infoText: {
    fontSize: 16,
    color: '#334155',
    fontWeight: '500',
  },
  button: {
    backgroundColor: '#2563EB',
    width: '100%',
    padding: 18,
    borderRadius: 15,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 12,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
  footer: {
    color: '#94A3B8',
    fontSize: 14,
    marginTop: 25,
  },
});
