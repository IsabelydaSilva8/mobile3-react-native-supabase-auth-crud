import { Button, Card, Text } from 'react-native-paper';

export interface Post {
  id: string;
  texto: string;
  user_id: string;
  autor_email: string;
  autor_nome?: string;
}

interface CardProps {
  post: Post;
  isOwner: boolean; 
  onEdit: (post: Post) => void; 
  onDelete: (id: string) => void; 
}

export function PostCard({ post, isOwner, onEdit, onDelete }: CardProps) {
  return (
    <Card mode="elevated" style={{ marginBottom: 12 }}>
      <Card.Title
        title={post.autor_nome || post.autor_email}
        subtitle={post.autor_email}
      />
      <Card.Content>
        <Text variant="bodyLarge">{post.texto}</Text>
      </Card.Content>

      {isOwner && (
        <Card.Actions>
          <Button onPress={() => onEdit(post)}>Editar</Button>
          <Button textColor="#d32f2f" onPress={() => onDelete(post.id)}>
            Excluir
          </Button>
        </Card.Actions>
      )}
    </Card>
  );
}