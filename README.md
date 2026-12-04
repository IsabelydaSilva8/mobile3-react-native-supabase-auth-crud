#  mobile3-react-native-supabase-auth-crud

Aplicativo com um sistema te autenticação card com CRUD

## Funcionalidades

- [x] Cadastro de novos usuários com nome de usuário, e-mail e senha
- [x] Login e autenticação persistente com Supabase
- [x] Menu lateral (Drawer) personalizado com dados do usuário logado e opção de sair (Logout)


## Tecnologias Utilizadas

- [React Native](https://reactnative.dev) + [Expo](https://expo.dev)
- [TypeScript](https://typescriptlang.org)
- [React Native Paper](https://github.io) (Componentes de interface)
- [React Navigation](https://reactnavigation.org) (Navegação em Stack e Drawer)
- [Supabase](https://supabase.com) (Autenticação e Banco de Dados)

## ⚙️ Como rodar o projeto

### 1. Pré-requisitos
Certifique-se de ter o [Node.js](https://nodejs.org) instalado na sua máquina e o aplicativo **Expo Go** no seu celular (ou um emulador configurado).

### 2. Clonar o repositório e instalar dependências
```bash
git clone https://github.com
cd mobile3-react-native-supabase-auth-crud
npm install
```

### 3. Configurar as variáveis de ambiente
Crie um arquivo chamado `.env` na raiz do projeto e adicione as chaves do seu projeto no Supabase:

```env
EXPO_PUBLIC_SUPABASE_URL=sua_url_do_supabase_aqui
EXPO_PUBLIC_SUPABASE_ANON_KEY=sua_chave_anon_do_supabase_aqui
```

### 4. Iniciar o projeto
```bash
npx expo start
```
Escaneie o QR Code exibido no terminal com o aplicativo **Expo Go** ou pressione `w` para abrir na web.
