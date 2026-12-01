import { Button, Text, View } from 'react-native';

export interface Post {
  id: string;
  texto: string;
  user_id: string;
  autor_email: string;
  autor_nome?: string;
}

interface CardProps {
  post: Post;
  isOwner: boolean; // Diz se o usuário logado é o dono deste card
  onEdit: (post: Post) => void; // Função disparada ao clicar em Editar
  onDelete: (id: string) => void; // Função disparada ao clicar em Excluir
}

export function PostCard({ post, isOwner, onEdit, onDelete }: CardProps) {
  return (
    <View>
      <Text>AutorName: {post.autor_nome || post.autor_email}</Text>
      <Text>AutorEmail: {post.autor_email}</Text>
      <Text>Mensagem: {post.texto}</Text>

      {/* Só exibe os botões se isOwner for verdadeiro */}
      {isOwner && (
        <View>
          <Button title="Editar" onPress={() => onEdit(post)} />
          <Button title="Excluir" onPress={() => onDelete(post.id)} />
        </View>
      )}
    </View>
  );
}