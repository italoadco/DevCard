# DevCard

Aplicativo desenvolvido em React Native com Expo Router para criar um cartão de visita digital de desenvolvedor mobile.

## O que o app faz

O DevCard permite que o usuário preencha seus dados profissionais, escolha uma cor para o cartão e visualize um cartão estilizado com nome, cargo, empresa, tecnologia favorita e nível profissional calculado pelos anos de experiência.

## Como executar

```bash
npm install
npx expo start -c
```

Depois, abra no emulador Android/iOS ou no Expo Go.

## Estrutura do projeto

```text
projeto-devcard/
├── app.json
├── package.json
├── README.md
└── src/
    └── app/
        ├── _layout.tsx
        ├── index.tsx
        ├── cadastro.tsx
        ├── preview.tsx
        └── sucesso.tsx
```

## Telas do aplicativo

### 1. Boas-vindas

Tela inicial do aplicativo, com o título **DevCard**, subtítulo e botão **Criar meu cartão**. Ao clicar no botão, o usuário é direcionado para a tela de cadastro usando `router.push('/cadastro')`.

![Tela de boas-vindas](assets/screenshots/01-boas-vindas.svg)

### 2. Cadastro

Tela com formulário para preenchimento dos dados do desenvolvedor. Possui 5 campos principais: nome completo, cargo, empresa, anos de experiência e tecnologia favorita. Também possui três botões para escolha da cor do cartão: azul, verde ou roxo.

As validações exibem mensagens de erro abaixo dos campos quando algum dado obrigatório está incorreto.

![Tela de cadastro](assets/screenshots/02-cadastro.svg)

### 3. Preview do cartão

Tela que recebe os dados por params usando `useLocalSearchParams` com tipagem. O cartão muda a cor de fundo conforme a escolha do usuário e exibe um avatar circular com a primeira letra do nome.

A badge de nível é calculada pelos anos de experiência:

- 0 a 2 anos: Júnior
- 3 a 5 anos: Pleno
- 6 ou mais anos: Sênior

Essa tela possui os botões **Editar dados**, que usa `router.back()`, e **Finalizar**, que usa `router.replace('/sucesso')`.

![Tela de preview](assets/screenshots/03-preview.svg)

### 4. Sucesso

Tela final de confirmação, exibindo um ícone de sucesso, a mensagem **Cartão criado com sucesso!** e o botão **Criar outro cartão**, que volta para o início usando `router.replace('/')`.

![Tela de sucesso](assets/screenshots/04-sucesso.svg)

## Recursos implementados

- Expo Router com 4 rotas.
- Uso correto de `router.push`, `router.back` e `router.replace`.
- Formulário com `useState` individual para cada campo.
- Validação completa dos campos obrigatórios.
- Campo numérico com `keyboardType="numeric"`.
- Passagem de dados por params para o preview.
- Leitura dos params com `useLocalSearchParams` tipado.
- Layout com Flexbox.
- Cor do cartão definida por lógica condicional.
- Badge de nível definida por lógica condicional.
