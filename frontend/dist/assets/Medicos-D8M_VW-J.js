import{C as e,S as t,g as n,h as r,u as i,x as a}from"./index-DZlmOFCt.js";import{t as o}from"./CardMedico-BqQV13iE.js";var s=e(t(),1),c=n();function l(){let[e,t]=a(),[n,l]=(0,s.useState)([]),[u,d]=(0,s.useState)(!0),[f,p]=(0,s.useState)(``);(0,s.useEffect)(()=>{let e=!0;return i.listar().then(({data:t})=>{e&&l(t.dados||[])}).catch(t=>{e&&p(t.message||`Não foi possível carregar os médicos.`)}).finally(()=>{e&&d(!1)}),()=>{e=!1}},[]);let m=e.get(`pesquisa`)||``,h=e.get(`especialidade`)||``,[g,_]=(0,s.useState)(m),[v,y]=(0,s.useState)(m),[b,x]=(0,s.useState)(h),[S,C]=(0,s.useState)(``);(0,s.useEffect)(()=>{Promise.resolve().then(()=>{let t=e.get(`pesquisa`)||``,n=e.get(`especialidade`)||``;_(t),y(t),x(n)})},[e]);let w=n.filter(e=>{let t=v.trim().toLowerCase(),n=b.trim().toLowerCase(),r=t===``||e.nome.toLowerCase().includes(t)||e.especialidade.toLowerCase().includes(t),i=n===``||e.especialidade.toLowerCase()===n;return r&&i});function T(e){e.preventDefault();let n=g.trim();if(n===``){C(`Digite o nome de um médico ou especialidade.`);return}if(n.length<2){C(`Digite pelo menos 2 caracteres.`);return}C(``),t({pesquisa:n})}function E(){_(``),C(``),t({})}let D=v.trim()!==``||b.trim()!==``;return(0,c.jsxs)(`main`,{className:`min-h-screen bg-fundo`,children:[(0,c.jsx)(`section`,{className:`border-b border-borda bg-white`,children:(0,c.jsxs)(`div`,{className:`
          mx-auto
          max-w-7xl
          px-5
          py-14
          sm:px-8
          sm:py-16
          lg:px-10
        `,children:[(0,c.jsxs)(`div`,{className:`max-w-3xl`,children:[(0,c.jsx)(`p`,{className:`
              text-sm
              uppercase
              tracking-[0.16em]
              font-bold
              text-primaria
            `,children:`Profissionais`}),(0,c.jsx)(`h1`,{className:`
              text-4xl
              sm:text-5xl
              font-bold
              tracking-tight
              text-texto
              mt-3
            `,children:`Encontre um médico`}),(0,c.jsx)(`p`,{className:`
              text-lg
              text-texto-secundario
              mt-5
              max-w-2xl
              leading-relaxed
            `,children:`Pesquise pelo nome do médico ou pela especialidade que procura.`})]}),(0,c.jsxs)(`form`,{onSubmit:T,className:`mt-8 max-w-3xl rounded-2xl border border-borda bg-fundo p-2 sm:flex sm:items-center`,children:[(0,c.jsxs)(`div`,{className:`
              flex
              flex-col
              sm:flex-row
              gap-3
            `,children:[(0,c.jsx)(`input`,{type:`search`,placeholder:`Nome do médico ou especialidade`,value:g,onChange:e=>{_(e.target.value),C(``)},className:`
                  min-w-0
                  flex-1
                  border
                  border-borda
                  bg-white
                  rounded-xl
                  px-4
                  py-3
                  outline-none
                  focus:border-primaria
                  focus:ring-2
                  focus:ring-primaria/20
                `}),(0,c.jsx)(`button`,{type:`submit`,className:`
                  bg-primaria
                  text-white
                  px-6
                  py-3
                  rounded-xl
                  font-medium
                  hover:bg-primaria-hover
                  transition
                  cursor-pointer
                `,children:(0,c.jsxs)(`span`,{className:`inline-flex items-center justify-center gap-2`,children:[(0,c.jsx)(r,{name:`search`,size:17}),` Pesquisar`]})}),D&&(0,c.jsx)(`button`,{type:`button`,onClick:E,className:`
                    border
                    border-gray-300
                    text-texto
                    px-6
                    py-3
                    rounded-lg
                    font-medium
                    hover:bg-gray-50
                    transition
                    cursor-pointer
                  `,children:`Limpar`})]}),S&&(0,c.jsx)(`p`,{className:`
                mt-3
                text-sm
                text-red-600
              `,children:S})]})]})}),(0,c.jsxs)(`section`,{className:`
        mx-auto
        max-w-7xl
        px-5
        py-12
        sm:px-8
        sm:py-14
        lg:px-10
      `,children:[(0,c.jsxs)(`div`,{className:`
          flex
          flex-col
          sm:flex-row
          sm:items-center
          sm:justify-between
          gap-3
          mb-6
        `,children:[(0,c.jsx)(`div`,{children:b?(0,c.jsxs)(c.Fragment,{children:[(0,c.jsx)(`p`,{className:`
                  text-sm
                  text-texto-secundario
                `,children:`Especialidade seleccionada`}),(0,c.jsx)(`h2`,{className:`
                  text-2xl
                  font-bold
                  text-texto
                  mt-1
                `,children:b})]}):v?(0,c.jsxs)(c.Fragment,{children:[(0,c.jsx)(`h2`,{className:`
                  text-2xl
                  font-bold
                  text-texto
                `,children:`Resultados da pesquisa`}),(0,c.jsxs)(`p`,{className:`
                  text-texto-secundario
                  mt-1
                `,children:[`Resultados para:`,` `,(0,c.jsxs)(`span`,{className:`
                    font-medium
                    text-texto
                  `,children:[`"`,v,`"`]})]})]}):(0,c.jsxs)(c.Fragment,{children:[(0,c.jsx)(`h2`,{className:`
                  text-2xl
                  font-bold
                  text-texto
                `,children:`Médicos disponíveis`}),(0,c.jsx)(`p`,{className:`
                  text-texto-secundario
                  mt-1
                `,children:`Consulte os profissionais disponíveis.`})]})}),(0,c.jsxs)(`p`,{className:`
            text-sm
            text-texto-secundario
          `,children:[w.length,` `,w.length===1?`médico encontrado`:`médicos encontrados`]})]}),u?(0,c.jsx)(`div`,{role:`status`,className:`rounded-2xl border border-borda bg-white p-10 text-center text-texto-secundario`,children:`A carregar médicos...`}):f?(0,c.jsx)(`div`,{role:`alert`,className:`rounded-2xl border border-red-200 bg-red-50 p-6 text-red-800`,children:f}):w.length>0?(0,c.jsx)(`div`,{className:`
            grid
            grid-cols-1
            sm:grid-cols-2
            lg:grid-cols-3
            gap-6
          `,children:w.map(e=>(0,c.jsx)(o,{id:e.id,nome:e.nome,especialidade:e.especialidade,experiencia:e.experiencia,foto:e.foto},e.id))}):(0,c.jsxs)(`div`,{className:`
            bg-white
            border
            border-borda
            rounded-2xl
            p-10
            text-center
            shadow-sm
          `,children:[(0,c.jsx)(`h3`,{className:`
              text-xl
              font-bold
              text-texto
            `,children:`Nenhum médico encontrado`}),(0,c.jsx)(`p`,{className:`
              text-texto-secundario
              mt-3
            `,children:`Não encontrámos médicos correspondentes aos filtros seleccionados.`}),(0,c.jsx)(`button`,{type:`button`,onClick:E,className:`
                mt-6
                bg-primaria
                text-white
                px-5
                py-2.5
                rounded-lg
                font-medium
                hover:bg-primaria-hover
                transition
                cursor-pointer
              `,children:`Ver todos os médicos`})]})]})]})}export{l as default};