# IntegraSUS para Android, iOS e web

O Expo renderiza as mesmas telas React Native nos três ambientes. No navegador, o Express serve a exportação React Native Web. O cliente da API e os menus por perfil estão em `shared/`.

## Estrutura do frontend

| Pasta em `mobile/src` | Responsabilidade |
| --- | --- |
| `application/` | Inicialização do Expo, navegação, sessão e composição da área autenticada |
| `features/` | Telas e componentes de acesso, painel, pacientes, receitas, estoque e dispensação |
| `components/` | Botões, campos, modais, tabelas e outros componentes usados por várias telas |
| `domain/` | Tipos de dados e regras compartilhadas, como validação do código de retirada e classificação de estoque |
| `services/` | Acesso à API, armazenamento da sessão e impressão ou exportação de receitas |
| `hooks/` e `theme/` | Estado de operações assíncronas, breakpoints, cores, tipografia e estilos de layout |

As telas usam os componentes compartilhados e os serviços. O tema define os padrões visuais, e cada componente cuida dos próprios estilos. Para alterar o botão em todo o sistema, edite `components/ui/Button.tsx`. Campos de texto e seletores compartilham `components/forms/fieldStyles.ts`. As tabelas de pacientes e de receitas usam `components/data-display/DataTable.tsx`.

## Executar

Em um terminal na raiz do repositório, inicie o servidor:

```powershell
npm ci
npm start
```

Em outro terminal, prepare e inicie o app:

```powershell
cd mobile
npm ci
npm start
```

Abra o QR code no Expo Go compatível com o SDK 58 ou pressione `a` para abrir no emulador Android. Para abrir no simulador iOS, use um Mac com Xcode e pressione `i`. [Configuração de dispositivos na documentação do Expo](https://docs.expo.dev/get-started/set-up-your-environment/).

Para desenvolver no navegador, mantenha a API rodando e execute `npm run web` na pasta `mobile`. O app usa a porta 3000 no mesmo host que você abriu no navegador. O endereço padrão é `http://localhost:3000` e pode ser alterado com `EXPO_PUBLIC_WEB_API_URL`. Para o Express servir o app, execute `npm run web:build` na raiz do repositório. A exportação usa a API do mesmo endereço da interface por padrão.

Configure `EXPO_PUBLIC_API_URL` em `mobile/.env` quando precisar especificar o endereço da API. Copie `.env.example` e ajuste o valor. Reinicie o Expo ao editar o arquivo.

| Onde testar | Endereço habitual |
| --- | --- |
| Emulador Android padrão | `http://10.0.2.2:3000` |
| Simulador iOS no mesmo Mac da API | `http://localhost:3000` |
| Celular e computador na mesma rede | `http://IP_DO_COMPUTADOR:3000` |

No celular, use o IPv4 do computador mesmo quando o Metro estiver em modo túnel. Sem configuração explícita em desenvolvimento, o app tenta usar o host do Metro ou o endereço do emulador. Para builds distribuídos, defina a URL da API com HTTPS. Se uma compilação nativa própria de desenvolvimento precisar acessar HTTP local, habilite `INTEGRASUS_ALLOW_LOCAL_HTTP=1` antes da compilação.

Se o emulador Android não alcançar `10.0.2.2`, execute `adb reverse tcp:3000 tcp:3000` com o emulador aberto e use `http://127.0.0.1:3000` no `mobile/.env`.

O médico cadastra pacientes, emite receitas e acompanha as próprias prescrições. O farmacêutico gerencia estoque, consulta códigos e registra dispensações. A consulta pública também está disponível antes do login. O app usa o armazenamento seguro do sistema para restaurar a sessão.

```powershell
npm run check
npx expo install --check
npx expo export --platform android --platform ios
```
