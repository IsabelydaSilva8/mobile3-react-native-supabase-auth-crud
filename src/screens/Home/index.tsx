
import { Session } from '@supabase/supabase-js';
import { useEffect, useState } from 'react';
import { Alert, Button, FlatList, Text, TextInput, View } from 'react-native';
import { Post, PostCard } from '../../components/Card';
import { supabase } from '../../lib/supabase';



export function Home() {
  const [session, setSession] = useState<Session | null>(null);
  const [posts, setPosts] = useState<Post[]>([]);
  const [texto, setTexto] = useState('');
  const [editandoId, setEditandoId] = useState<string | null>(null);
  const nomeUsuario =
    session?.user.user_metadata?.full_name ??
    session?.user.user_metadata?.name ??
    session?.user.email ??
    'Usuário';

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => setSession(session));
    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
    });

    carregarPosts();
    return () => listener.subscription.unsubscribe();
  }, []);

  async function carregarPosts() {
    const { data, error } = await supabase
      .from('posts')
      .select('*')
      .order('created_at', { ascending: false });

    if (!error && data) setPosts(data);
  }

  async function salvarPost() {
    if (!session) return;
    if (!texto.trim()) return Alert.alert('Aviso', 'Digite uma mensagem.');

    if (editandoId) {
      const { error } = await supabase
        .from('posts')
        .update({ texto })
        .eq('id', editandoId);

      if (error) Alert.alert('Erro ao editar', error.message);
      setEditandoId(null);
    } else {
      const { error } = await supabase.from('posts').insert({
        texto,
        user_id: session.user.id,
        autor_email: session.user.email,
        autor_nome: nomeUsuario,
      });


      if (error) Alert.alert('Erro ao criar', error.message);
    }

    setTexto('');
    carregarPosts();
  }

  async function deletarPost(id: string) {
    const { error } = await supabase.from('posts').delete().eq('id', id);
    if (error) Alert.alert('Erro ao excluir', error.message);
    else carregarPosts();
  }

  function iniciarEdicao(post: Post) {
    setEditandoId(post.id);
    setTexto(post.texto);
  }

  return (
    <View>
      {session ? (
        <View>
          <Text>Logado como: {nomeUsuario}</Text>
          <Text>Email: {session.user.email}</Text>
          <Button title="Sair" onPress={() => supabase.auth.signOut()} />
        </View>
      ) : (
        <View>
          <Text>Visitante (Faça login para postar)</Text>
          <Button title="Login" onPress={() => navigation.navigate('Login')} />
          <Button title="Registrar" onPress={() => navigation.navigate('Register')} />
        </View>
      )}

      {session && (
        <View>
          <TextInput
            placeholder="Escreva sua mensagem..."
            value={texto}
            onChangeText={setTexto}
          />
          <Button
            title={editandoId ? 'Atualizar Card' : 'Publicar Card'}
            onPress={salvarPost}
          />
          {editandoId && (
            <Button
              title="Cancelar Edição"
              onPress={() => {
                setEditandoId(null);
                setTexto('');
              }}
            />
          )}
        </View>
      )}

      <FlatList
        data={posts}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <PostCard
            post={item}
            isOwner={session?.user.id === item.user_id}
            onEdit={iniciarEdicao}
            onDelete={deletarPost}
          />
        )}
      />
    </View>
  );
}
