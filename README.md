# TaskFlow App

Projeto desenvolvido em React Native + Expo + TypeScript conforme requisitos do checkpoint.

## Como executar

1. Instale as dependências:

```bash
npm install
```

2. Rode o projeto:

```bash
npm start
```

3. Abra no Expo Go (QR Code) ou emulador.

## Usuários de teste

- `admin` / `123` → abre na aba Configurações
- `user` / `123` → abre na aba Home

## Funcionalidades implementadas

- Login com usuários hardcoded
- Persistência de sessão (AsyncStorage)
- Logout com limpeza da sessão
- Stack + Bottom Tabs (React Navigation)
- Home com consumo de API (frase motivacional)
- CRUD completo de tarefas
- Filtro de tarefas (todas, pendentes, concluídas)
- Persistência local de tarefas por usuário
- Tema light/dark persistente
- Preferência de tratamento (Sr., Sra., Srta.) persistente
- Context API (`AuthContext`, `TaskContext`, `ThemeContext`)
- Componentes reutilizáveis
- Tipagem forte em TypeScript sem `any`
