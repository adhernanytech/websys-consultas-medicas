import{C as e,S as t,g as n,h as r,r as i,y as a}from"./index-DZlmOFCt.js";import{t as o}from"./imagem-BmHCGk1E.js";var s=e(t(),1),c=n();function l(){let e=a(),{registar:t,login:n}=i(),[l,u]=(0,s.useState)({nome:``,email:``,telefone:``,senha:``,confirmarSenha:``}),[d,f]=(0,s.useState)(``),[p,m]=(0,s.useState)(!1),[h,g]=(0,s.useState)(!1),[_,v]=(0,s.useState)(!1),[y,b]=(0,s.useState)(``),[x,S]=(0,s.useState)(``),[C,w]=(0,s.useState)(!1),[T,E]=(0,s.useState)(!1);function D(e){let{name:t,value:n}=e.target;u(e=>({...e,[t]:n}))}async function O(e){let t=e.target.files?.[0];if(t){if(!t.type.startsWith(`image/`)){b(`Seleccione um ficheiro de imagem válido.`),S(`erro`);return}if(t.size>5242880){b(`A fotografia deve ter no máximo 5 MB.`),S(`erro`);return}try{let e=await o(t);f(e),b(``),S(``)}catch(e){console.error(e),b(`Não foi possível processar a fotografia.`),S(`erro`)}}}function k(){f(``);let e=document.getElementById(`foto`);e&&(e.value=``)}async function A(r){if(r.preventDefault(),b(``),S(``),l.nome.trim()===``){b(`Digite o seu nome completo.`),S(`erro`);return}if(l.nome.trim().length<3){b(`O nome deve ter pelo menos 3 caracteres.`),S(`erro`);return}if(l.email.trim()===``){b(`Digite o seu email.`),S(`erro`);return}if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(l.email.trim())){b(`Digite um email válido.`),S(`erro`);return}if(l.telefone.trim()===``){b(`Digite o seu número de telefone.`),S(`erro`);return}if(l.telefone.trim().length<9){b(`Digite um número de telefone válido.`),S(`erro`);return}if(l.senha===``){b(`Crie uma palavra-passe.`),S(`erro`);return}if(l.senha.length<12){b(`A palavra-passe deve ter pelo menos 12 caracteres.`),S(`erro`);return}if(l.confirmarSenha===``){b(`Confirme a sua palavra-passe.`),S(`erro`);return}if(l.senha!==l.confirmarSenha){b(`As palavras-passe não coincidem.`),S(`erro`);return}if(!_){b(`É necessário aceitar os Termos e Condições.`),S(`erro`);return}w(!0),b(`A criar a sua conta...`),S(`sucesso`);try{await t({nome:l.nome.trim(),email:l.email.trim().toLowerCase(),telefone:l.telefone.trim(),senha:l.senha}),await n(l.email.trim().toLowerCase(),l.senha),b(`Conta criada com sucesso!`),S(`sucesso`),setTimeout(()=>{e(`/paciente/dashboard`,{replace:!0})},800)}catch(e){b(e.message||`Ocorreu um erro ao criar a conta.`),S(`erro`),w(!1)}}function j(){E(!0),b(``),S(``),setTimeout(()=>{E(!1),b(`O registo com Google será implementado posteriormente.`),S(`sucesso`)},1e3)}return(0,c.jsx)(`main`,{className:`min-h-screen bg-fundo flex items-center justify-center px-5 py-12 sm:px-6`,children:(0,c.jsxs)(`div`,{className:`w-full max-w-2xl border border-borda bg-white rounded-3xl shadow-xl shadow-slate-900/5 p-6 sm:p-10`,children:[(0,c.jsxs)(`div`,{className:`text-center`,children:[(0,c.jsx)(`div`,{className:`mx-auto w-14 h-14 bg-primaria/10 rounded-2xl flex items-center justify-center`,children:(0,c.jsx)(r,{name:`clinic`,size:26,className:`text-primaria`})}),(0,c.jsx)(`h1`,{className:`text-3xl font-bold tracking-tight text-texto mt-5`,children:`Criar uma conta`}),(0,c.jsx)(`p`,{className:`text-texto-secundario mt-2`,children:`Crie a sua conta para começar a utilizar o sistema.`})]}),y&&(0,c.jsx)(`div`,{className:`
              mt-6
              p-4
              rounded-lg
              text-sm
              ${x===`erro`?`bg-red-50 text-erro`:`bg-green-50 text-sucesso`}
            `,children:y}),(0,c.jsxs)(`form`,{onSubmit:A,className:`mt-8`,children:[(0,c.jsxs)(`div`,{children:[(0,c.jsx)(`label`,{className:`block text-texto font-medium mb-2`,children:`Fotografia`}),(0,c.jsxs)(`div`,{className:`flex flex-col sm:flex-row items-center gap-5`,children:[(0,c.jsx)(`div`,{className:`w-28 h-28 rounded-full border-2 border-borda overflow-hidden bg-gray-50 flex items-center justify-center shrink-0`,children:d?(0,c.jsx)(`img`,{src:d,alt:`Pré-visualização da fotografia`,className:`w-full h-full object-cover`}):(0,c.jsx)(`span`,{className:`text-texto-secundario text-sm text-center px-3`,children:`Sem fotografia`})}),(0,c.jsxs)(`div`,{className:`flex-1 w-full`,children:[(0,c.jsx)(`input`,{id:`foto`,type:`file`,accept:`image/*`,onChange:O,className:`
                    w-full
                    border
                    border-borda
                    rounded-lg
                    px-4
                    py-3
                    text-sm
                    bg-white
                    cursor-pointer
                  `}),(0,c.jsx)(`p`,{className:`text-xs text-texto-secundario mt-2`,children:`Opcional. Prefira uma fotografia tipo-passe. Tamanho máximo: 5 MB.`}),d&&(0,c.jsx)(`button`,{type:`button`,onClick:k,className:`
                      mt-2
                      text-sm
                      text-erro
                      hover:underline
                      cursor-pointer
                    `,children:`Remover fotografia`})]})]})]}),(0,c.jsxs)(`div`,{className:`mt-5`,children:[(0,c.jsx)(`label`,{className:`block text-texto font-medium mb-2`,children:`Nome completo`}),(0,c.jsx)(`input`,{type:`text`,name:`nome`,value:l.nome,onChange:D,placeholder:`Digite o seu nome completo`,className:`
                w-full
                border
                border-borda
                rounded-lg
                px-4
                py-3
                outline-none
                focus:ring-2
                focus:ring-primaria
              `})]}),(0,c.jsxs)(`div`,{className:`mt-5`,children:[(0,c.jsx)(`label`,{className:`block text-texto font-medium mb-2`,children:`Email`}),(0,c.jsx)(`input`,{type:`email`,name:`email`,value:l.email,onChange:D,placeholder:`exemplo@email.com`,className:`
                w-full
                border
                border-borda
                rounded-lg
                px-4
                py-3
                outline-none
                focus:ring-2
                focus:ring-primaria
              `})]}),(0,c.jsxs)(`div`,{className:`mt-5`,children:[(0,c.jsx)(`label`,{className:`block text-texto font-medium mb-2`,children:`Telefone`}),(0,c.jsx)(`input`,{type:`tel`,name:`telefone`,value:l.telefone,onChange:D,placeholder:`Digite o seu número de telefone`,className:`
                w-full
                border
                border-borda
                rounded-lg
                px-4
                py-3
                outline-none
                focus:ring-2
                focus:ring-primaria
              `})]}),(0,c.jsxs)(`div`,{className:`mt-5`,children:[(0,c.jsx)(`label`,{className:`block text-texto font-medium mb-2`,children:`Palavra-passe`}),(0,c.jsxs)(`div`,{className:`relative`,children:[(0,c.jsx)(`input`,{type:p?`text`:`password`,name:`senha`,value:l.senha,onChange:D,placeholder:`Crie uma palavra-passe`,className:`
                  w-full
                  border
                  border-borda
                  rounded-lg
                  px-4
                  py-3
                  pr-20
                  outline-none
                  focus:ring-2
                  focus:ring-primaria
                `}),(0,c.jsx)(`button`,{type:`button`,onClick:()=>m(!p),className:`
                  absolute
                  right-3
                  top-1/2
                  -translate-y-1/2
                  text-sm
                  text-texto
                  hover:underline
                  cursor-pointer
                `,children:p?`Ocultar`:`Mostrar`})]})]}),(0,c.jsxs)(`div`,{className:`mt-5`,children:[(0,c.jsx)(`label`,{className:`block text-texto font-medium mb-2`,children:`Confirmar palavra-passe`}),(0,c.jsxs)(`div`,{className:`relative`,children:[(0,c.jsx)(`input`,{type:h?`text`:`password`,name:`confirmarSenha`,value:l.confirmarSenha,onChange:D,placeholder:`Digite novamente a palavra-passe`,className:`
                  w-full
                  border
                  border-borda
                  rounded-lg
                  px-4
                  py-3
                  pr-20
                  outline-none
                  focus:ring-2
                  focus:ring-primaria
                `}),(0,c.jsx)(`button`,{type:`button`,onClick:()=>g(!h),className:`
                  absolute
                  right-3
                  top-1/2
                  -translate-y-1/2
                  text-sm
                  text-texto
                  hover:underline
                  cursor-pointer
                `,children:h?`Ocultar`:`Mostrar`})]})]}),(0,c.jsxs)(`div`,{className:`mt-6 flex items-start gap-3`,children:[(0,c.jsx)(`input`,{type:`checkbox`,checked:_,onChange:e=>v(e.target.checked),className:`mt-1 w-4 h-4`}),(0,c.jsxs)(`p`,{className:`text-sm text-texto-secundario`,children:[`Li e aceito os`,` `,(0,c.jsx)(`button`,{type:`button`,className:`text-primaria hover:underline`,children:`Termos e Condições`}),` `,`e a`,` `,(0,c.jsx)(`button`,{type:`button`,className:`text-primaria hover:underline`,children:`Política de Privacidade`})]})]}),(0,c.jsx)(`button`,{type:`submit`,disabled:C,className:`
              w-full
              mt-6
              bg-primaria
              text-white
              py-3
              rounded-lg
              font-medium
              hover:bg-primaria-hover
              disabled:bg-primaria-fraca
              disabled:cursor-not-allowed
              cursor-pointer
            `,children:C?`A criar conta...`:`Criar conta`}),(0,c.jsxs)(`div`,{className:`flex items-center gap-4 my-6`,children:[(0,c.jsx)(`div`,{className:`flex-1 h-px bg-gray-300`}),(0,c.jsx)(`span`,{className:`text-sm text-gray-500`,children:`ou`}),(0,c.jsx)(`div`,{className:`flex-1 h-px bg-gray-300`})]}),(0,c.jsxs)(`button`,{type:`button`,onClick:j,disabled:T,className:`
              w-full
              border
              border-gray-300
              bg-white
              text-texto-secundario
              py-3
              rounded-lg
              font-medium
              hover:bg-gray-50
              disabled:bg-gray-100
              disabled:cursor-not-allowed
              flex
              items-center
              justify-center
              gap-3
              cursor-pointer
            `,children:[(0,c.jsx)(`span`,{className:`font-bold`,children:`G`}),T?`A ligar ao Google...`:`Continuar com Google`]}),(0,c.jsx)(`p`,{className:`text-center text-texto-secundario mt-6`,children:`Já possui uma conta?`}),(0,c.jsx)(`button`,{type:`button`,onClick:()=>e(`/login`),className:`
              w-full
              mt-3
              border
              border-borda
              text-texto-secundario
              py-3
              rounded-lg
              hover:bg-gray-50
              cursor-pointer
            `,children:`Entrar na minha conta`})]})]})})}export{l as default};