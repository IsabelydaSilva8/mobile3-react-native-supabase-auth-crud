import { useNavigation } from '@react-navigation/native';
import { useState } from 'react';
import { View } from 'react-native';
import { Button, Text, TextInput } from 'react-native-paper';
import { supabase } from '../../lib/supabase';

export function Login() {
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const navigation = useNavigation<any>();

  async function handleLogin() {
    if (!email.trim() || !password) {
      return alert('Preencha e-mail e senha.');
    }

    setLoading(true);
    const { error } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password,
    });
    setLoading(false);

    if (error) {
      alert('Erro ao entrar: ' + error.message);
    } else {
      navigation.navigate('Home');
    }
  }

  async function handleRegister() {
    if (!nome.trim() || !email.trim() || !password) {
      return alert('Preencha nome, e-mail e senha para cadastrar.');
    }

    setLoading(true);
    const { error } = await supabase.auth.signUp({
      email: email.trim(),
      password,
      options: {
        data: { username: nome.trim() },
      },
    });
    setLoading(false);

    if (error) {
      console.error('Erro ao cadastrar:', error.message);
      alert('Erro ao cadastrar: ' + error.message);
      return;
    }

    alert('Conta criada com sucesso! Agora você já pode clicar em Entrar.');
  }

  return (
    <View style={{ padding: 20, gap: 12, flex: 1, justifyContent: 'center' }}>
      <Text variant="headlineMedium">Acesso</Text>

      <TextInput
        label="Nome (necessário para cadastro)"
        value={nome}
        onChangeText={setNome}
        autoCapitalize="none"
      />

      <TextInput
        label="E-mail"
        value={email}
        onChangeText={setEmail}
        autoCapitalize="none"
        keyboardType="email-address"
      />

      <TextInput
        label="Senha (mínimo 6 caracteres)"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
      />

      <Button mode="contained" onPress={handleLogin} loading={loading} disabled={loading}>
        Entrar
      </Button>

      <Button mode="outlined" onPress={handleRegister} loading={loading} disabled={loading}>
        Cadastrar
      </Button>
    </View>
  );
}
