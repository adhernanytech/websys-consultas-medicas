import{C as e,S as t,_ as n,g as r,p as i,r as a,y as o}from"./index-DZlmOFCt.js";import{t as s}from"./imagem-BmHCGk1E.js";var c=e(t(),1),l=r();function u(){let e=o(),{usuario:t,actualizarUsuario:r}=a(),[u,d]=(0,c.useState)(!1),[f,p]=(0,c.useState)(!1),[m,h]=(0,c.useState)(!1),[g,_]=(0,c.useState)(``),[v,y]=(0,c.useState)(``),[b,x]=(0,c.useState)(!0),[S,C]=(0,c.useState)({nome:t?.nome||``,telefone:t?.telefone||``}),[w,T]=(0,c.useState)(t?.telefone||``),[E,D]=(0,c.useState)(t?.foto||null);if((0,c.useEffect)(()=>{let e=!0;return i.obterMeu().then(({data:n})=>{if(!e)return;let r=n.dados,i=r.telefone||``;T(i),C({nome:r.usuario?.nome||t?.nome||``,telefone:i})}).catch(t=>{e&&y(t.message||`Não foi possível carregar o perfil.`)}).finally(()=>{e&&x(!1)}),()=>{e=!1}},[t?.nome]),!t)return e(`/login`),null;if(t.tipo!==`paciente`&&t.role!==`paciente`)return e(`/`),null;if(t.ativo===!1)return e(`/login`),null;function O(e){let{name:t,value:n}=e.target;C(e=>({...e,[t]:n}))}async function k(e){let t=e.target.files?.[0];if(t){if(!t.type.startsWith(`image/`)){y(`Seleccione um ficheiro de imagem válido.`);return}y(``),_(``),p(!0);try{let e=await s(t);D(e)}catch(e){console.error(e),y(`Não foi possível processar a fotografia.`)}finally{p(!1)}}}function A(){t&&(C({nome:t.nome||``,telefone:w||t.telefone||``}),D(t.foto||null),y(``),_(``),d(!1))}async function j(e){if(e.preventDefault(),!t)return;y(``),_(``);let n=S.nome.trim(),a=S.telefone.trim();if(!n){y(`O nome completo é obrigatório.`);return}if(n.length<3){y(`O nome deve ter pelo menos 3 caracteres.`);return}h(!0);try{let{data:e}=await i.actualizarMeu({nome:n,telefone:a}),t=e.dados,o=t.usuario?.nome||n,s=t.telefone||``;T(s),r({nome:o,telefone:s}),C({nome:o,telefone:s}),d(!1),_(`Os seus dados foram actualizados com sucesso.`)}catch(e){y(e.message||`Ocorreu um erro ao actualizar o perfil.`)}finally{h(!1)}}if(!t)return null;if(b)return(0,l.jsx)(`main`,{className:`mx-auto max-w-xl p-8 text-texto-secundario`,children:`A carregar perfil...`});let M=t.nome?.charAt(0)?.toUpperCase()||`P`;return(0,l.jsxs)(`div`,{className:`max-w-xl mx-auto`,children:[(0,l.jsxs)(`div`,{className:`m-8`,children:[(0,l.jsx)(`h1`,{className:`text-3xl font-bold text-texto`,children:`Meu perfil`}),(0,l.jsx)(`p`,{className:`text-texto-secundario mt-2`,children:`Consulte e gere os seus dados pessoais.`})]}),g&&(0,l.jsx)(`div`,{className:`
            mb-6
            bg-green-50
            border border-green-200
            text-sucesso
            rounded-xl
            px-4 py-3
          `,children:g}),v&&(0,l.jsx)(`div`,{className:`
            mb-6
            bg-red-50
            border border-red-200
            text-erro
            rounded-xl
            px-4 py-3
          `,children:v}),(0,l.jsxs)(`div`,{className:`bg-fundo border border-borda rounded-2xl shadow-sm overflow-hidden`,children:[(0,l.jsx)(`div`,{className:`p-6 sm:p-8 border-b border-borda`,children:(0,l.jsxs)(`div`,{className:`flex flex-col sm:flex-row items-center sm:items-start gap-6`,children:[(0,l.jsx)(`div`,{className:`shrink-0`,children:u?(0,l.jsxs)(`div`,{className:`flex flex-col items-center gap-3`,children:[E?(0,l.jsx)(`img`,{src:E,alt:`Pré-visualização da fotografia`,className:`
                        w-32 h-32
                        rounded-full
                        object-cover
                        border-4
                        border-white
                        shadow-md
                      `}):(0,l.jsx)(`div`,{className:`
                        w-32 h-32
                        rounded-full
                        bg-primaria
                        text-white
                        flex items-center justify-center
                        text-4xl
                        font-bold
                        shadow-md
                      `,children:M}),(0,l.jsxs)(`label`,{className:`
                      cursor-pointer
                      text-sm
                      font-medium
                      text-primaria
                      hover:underline
                    `,children:[`Alterar fotografia`,(0,l.jsx)(`input`,{type:`file`,accept:`image/*`,onChange:k,className:`hidden`})]}),f&&(0,l.jsx)(`p`,{className:`text-xs text-texto-secundario`,children:`A processar fotografia...`})]}):t.foto?(0,l.jsx)(`img`,{src:t.foto,alt:`Fotografia de ${t.nome}`,className:`
                      w-32 h-32
                      rounded-full
                      object-cover
                      border-4
                      border-white
                      shadow-md
                    `}):(0,l.jsx)(`div`,{className:`
                      w-32 h-32
                      rounded-full
                      bg-primaria
                      text-white
                      flex items-center justify-center
                      text-4xl
                      font-bold
                      shadow-md
                    `,children:M})}),(0,l.jsxs)(`div`,{className:`text-center sm:text-left`,children:[(0,l.jsx)(`h2`,{className:`text-2xl font-bold text-texto`,children:t.nome}),(0,l.jsx)(`p`,{className:`text-texto-secundario mt-1`,children:`Paciente`}),(0,l.jsxs)(`p`,{className:`text-sm text-texto-secundario mt-3`,children:[`Membro desde`,` `,t.criadoEm?new Date(t.criadoEm).toLocaleDateString(`pt-PT`):`—`]})]})]})}),(0,l.jsx)(`div`,{className:`p-6 sm:p-8`,children:u?(0,l.jsxs)(`form`,{onSubmit:j,children:[(0,l.jsx)(`h3`,{className:`text-xl font-bold text-texto`,children:`Editar perfil`}),(0,l.jsx)(`p`,{className:`text-sm text-texto-secundario mt-1`,children:`Actualize os seus dados pessoais.`}),(0,l.jsxs)(`div`,{className:`space-y-5 mt-6`,children:[(0,l.jsxs)(`div`,{children:[(0,l.jsx)(`label`,{htmlFor:`nome`,className:`
                      block
                      text-sm
                      font-medium
                      text-texto
                      mb-2
                    `,children:`Nome completo`}),(0,l.jsx)(`input`,{id:`nome`,name:`nome`,type:`text`,value:S.nome,onChange:O,autoComplete:`name`,className:`
                      w-full
                      border border-borda
                      rounded-lg
                      px-4 py-3
                      text-texto
                      bg-white
                      outline-none
                      focus:ring-2
                      focus:ring-primaria/20
                      focus:border-primaria
                    `})]}),(0,l.jsxs)(`div`,{children:[(0,l.jsx)(`label`,{htmlFor:`email`,className:`
                      block
                      text-sm
                      font-medium
                      text-texto
                      mb-2
                    `,children:`Email`}),(0,l.jsx)(`input`,{id:`email`,type:`email`,value:t.email||``,disabled:!0,className:`
                      w-full
                      border border-borda
                      rounded-lg
                      px-4 py-3
                      text-texto-secundario
                      bg-gray-100
                      cursor-not-allowed
                    `}),(0,l.jsx)(`p`,{className:`text-xs text-texto-secundario mt-2`,children:`O email não pode ser alterado nesta área.`})]}),(0,l.jsxs)(`div`,{children:[(0,l.jsx)(`label`,{htmlFor:`telefone`,className:`
                      block
                      text-sm
                      font-medium
                      text-texto
                      mb-2
                    `,children:`Telefone`}),(0,l.jsx)(`input`,{id:`telefone`,name:`telefone`,type:`tel`,value:S.telefone,onChange:O,autoComplete:`tel`,placeholder:`Ex.: 923 000 000`,className:`
                      w-full
                      border border-borda
                      rounded-lg
                      px-4 py-3
                      text-texto
                      bg-white
                      outline-none
                      focus:ring-2
                      focus:ring-primaria/20
                      focus:border-primaria
                    `})]})]}),(0,l.jsxs)(`div`,{className:`flex flex-col sm:flex-row gap-3 mt-8 pt-6 border-t border-borda`,children:[(0,l.jsx)(`button`,{type:`submit`,disabled:m||f,className:`
                    flex-1
                    bg-primaria
                    text-white
                    px-5 py-3
                    rounded-lg
                    font-medium
                    hover:bg-primaria-hover
                    transition
                    cursor-pointer
                    disabled:opacity-50
                    disabled:cursor-not-allowed
                  `,children:m?`A guardar...`:`Guardar alterações`}),(0,l.jsx)(`button`,{type:`button`,onClick:A,disabled:m,className:`
                    flex-1
                    border border-borda
                    text-texto
                    px-5 py-3
                    rounded-lg
                    font-medium
                    hover:bg-gray-50
                    transition
                    cursor-pointer
                    disabled:opacity-50
                    disabled:cursor-not-allowed
                  `,children:`Cancelar`})]})]}):(0,l.jsxs)(l.Fragment,{children:[(0,l.jsx)(`h3`,{className:`text-xl font-bold text-texto`,children:`Dados pessoais`}),(0,l.jsx)(`p`,{className:`text-sm text-texto-secundario mt-1`,children:`Informações associadas à sua conta.`}),(0,l.jsxs)(`div`,{className:`grid grid-cols-1 sm:grid-cols-2 gap-6 mt-6`,children:[(0,l.jsxs)(`div`,{children:[(0,l.jsx)(`p`,{className:`text-sm text-texto-secundario`,children:`Nome completo`}),(0,l.jsx)(`p`,{className:`font-semibold text-texto mt-1`,children:t.nome||`—`})]}),(0,l.jsxs)(`div`,{children:[(0,l.jsx)(`p`,{className:`text-sm text-texto-secundario`,children:`Email`}),(0,l.jsx)(`p`,{className:`font-semibold text-texto mt-1 break-all`,children:t.email||`—`})]}),(0,l.jsxs)(`div`,{children:[(0,l.jsx)(`p`,{className:`text-sm text-texto-secundario`,children:`Telefone`}),(0,l.jsx)(`p`,{className:`font-semibold text-texto mt-1`,children:w||t.telefone||`—`})]}),(0,l.jsxs)(`div`,{children:[(0,l.jsx)(`p`,{className:`text-sm text-texto-secundario`,children:`Tipo de conta`}),(0,l.jsx)(`p`,{className:`font-semibold text-texto mt-1`,children:`Paciente`})]})]}),(0,l.jsxs)(`div`,{className:`flex flex-col sm:flex-row gap-3 mt-8 pt-6 border-t border-borda`,children:[(0,l.jsx)(`button`,{type:`button`,onClick:()=>{_(``),y(``),d(!0)},className:`
                    flex-1
                    bg-primaria
                    text-white
                    px-5 py-3
                    rounded-lg
                    font-medium
                    hover:bg-primaria-hover
                    transition
                    cursor-pointer
                  `,children:`Editar perfil`}),(0,l.jsx)(n,{to:`/paciente/dashboard`,className:`
                    flex-1
                    border border-borda
                    text-texto
                    px-5 py-3
                    rounded-lg
                    font-medium
                    hover:bg-gray-50
                    transition
                    text-center
                  `,children:`Voltar ao dashboard`})]})]})})]})]})}export{u as default};