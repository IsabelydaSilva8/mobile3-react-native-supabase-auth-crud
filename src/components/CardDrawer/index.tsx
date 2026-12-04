import {
    DrawerContentScrollView,
    DrawerItem,
    DrawerItemList,
} from '@react-navigation/drawer';
import { useEffect, useState } from 'react';
import { View } from 'react-native';
import { Avatar, Divider, Text } from 'react-native-paper';
import { supabase } from '../../lib/supabase'; // Ajuste o caminho do seu supabase

export function CustomDrawer(props: any) {
  const [nomeUsuario, setNomeUsuario] = useState('Carregando...');
  const [emailUsuario, setEmailUsuario] = useState('');

  useEffect(() => {
    async function carregarUsuario() {
      const { data: { user } } = await supabase.auth.getUser();
      if (user) {
        // Pega o 'username' que você salvou no cadastro (options.data.username)
        setNomeUsuario(user.user_metadata?.username || 'Usuário');
        setEmailUsuario(user.email || '');
      }
    }

    carregarUsuario();
  }, []);

  async function handleLogout() {
    await supabase.auth.signOut();
    // Volta para a tela de Login e limpa o histórico para o usuário não voltar apertando "Voltar"
    props.navigation.reset({
      index: 0,
      routes: [{ name: 'Login' }],
    });
  }

  return (
    <View style={{ flex: 1 }}>
      {/* Cabeçalho com o nome e e-mail do usuário */}
      <View style={{ padding: 20, paddingTop: 50, backgroundColor: '#6200ee', gap: 8 }}>
        <Avatar.Text
          size={48}
          label={nomeUsuario.substring(0, 2).toUpperCase()}
          style={{ backgroundColor: '#fff' }}
          color="#6200ee"
        />
        <Text variant="titleMedium" style={{ color: '#fff', fontWeight: 'bold' }}>
          {nomeUsuario}
        </Text>
        <Text variant="bodySmall" style={{ color: '#e0e0e0' }}>
          {emailUsuario}
        </Text>
      </View>

      {/* Lista padrão das telas do Drawer (Home, Perfil, etc.) */}
      <DrawerContentScrollView {...props}>
        <DrawerItemList {...props} />
      </DrawerContentScrollView>

      <Divider />

      {/* Botão fixo de Sair no rodapé do Drawer */}
      <View style={{ paddingBottom: 20 }}>
        <DrawerItem
          label="Sair"
          labelStyle={{ color: '#d32f2f', fontWeight: 'bold' }}
          onPress={handleLogout}
        />
      </View>
    </View>
  );
}
