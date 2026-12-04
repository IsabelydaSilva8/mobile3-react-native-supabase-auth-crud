import { useNavigation } from '@react-navigation/native';
import { useState } from 'react';
import { Alert, View } from 'react-native';
import { Button, Text, TextInput } from 'react-native-paper';
import { supabase } from '../../lib/supabase';


export function Register() {
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  
  const navigation = useNavigation<any>();

  async function handleRegister() {
    if (!nome.trim()) {
      return Alert.alert('Aviso', 'Digite um nome de usuário.');
    }

    const { error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          username: nome,
        },
      },
    });

    if (error) {
      return Alert.alert('Erro ao cadastrar', error.message);
    }

    Alert.alert('Sucesso', 'Conta criada! Verifique seu e-mail ou faça login.');
    navigation.navigate('Login');
  } 
  return (
    <View style={{ padding: 20, gap: 12, flex: 1, justifyContent: 'center' }}>
      <Text variant="headlineMedium">Criar Conta</Text>

      <TextInput
        placeholder="Nome de usuário (ex: joaosilva)"
        value={nome}
        onChangeText={setNome}
        autoCapitalize="none"
      />

      <TextInput
        placeholder="E-mail"
        value={email}
        onChangeText={setEmail}
        autoCapitalize="none"
        keyboardType="email-address"
      />

      <TextInput
        placeholder="Senha (mínimo 6 caracteres)"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
      />

      <Button onPress={handleRegister}>Cadastrar</Button>

      <Button
        onPress={() => navigation.navigate('Login')}
      >
        Já tem conta? Fazer Login
      </Button>
    </View>
  );
}
