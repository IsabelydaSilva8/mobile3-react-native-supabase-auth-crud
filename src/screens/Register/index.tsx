import { useState } from 'react';
import { Alert, Button, Text, TextInput, View } from 'react-native';
import { supabase } from '../../lib/supabase';


export function Register() {
  const [nome, setNome] = useState(''); 
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  async function handleRegister() {
    if (!nome.trim()) return Alert.alert('Aviso', 'Digite um nome de usuário.');

    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          username: nome,
        },
      },
    });

  return (
    <View>
      <Text>Criar Conta</Text>

       <TextInput
        placeholder="Nome de usuário (ex: joaosilva)"
        value={nome}
        onChangeText={setNome}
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

      <Button title="Cadastrar" onPress={handleRegister} />
      <Button title="Já tem conta? Fazer Login" onPress={() => navigation.navigate('Login')} />
    </View>
  );
}
}
