let botoesAdd = document.querySelectorAll<HTMLButtonElement>('.btn-adicionar');

function salvarTarefas(dia:string,lista:HTMLUListElement){
    const tarefas:Array<{texto:string;concluida:boolean}>=[];

    lista.querySelectorAll('li').forEach((item)=>{

    let itemspan= item.querySelector('span');
    const texto = itemspan ? itemspan.textContent || "" : "";
    const objectpush={texto:texto,concluida:itemspan?.classList.contains('line-through')||false};
    tarefas.push(objectpush);

  });
  localStorage.setItem(`dia:${dia}`,JSON.stringify(tarefas))
};

function criarTarefas(dia: string, lista: HTMLUListElement, texto: string, concluida: boolean = false) {
   let li = document.createElement('li');
   li.className = 'bg-white text-black p-2 rounded shadow flex justify-between items-center';

   let span = document.createElement('span');
   span.textContent = texto;

   if (concluida) {
     span.classList.add('tarefa-concluida', 'line-through', 'opacity-60');
   }

   const btn_remove = document.createElement('button');
   btn_remove.textContent = '🗑️';
   btn_remove.className = 'ml-2 text-red-500 font-bold';

   span.addEventListener('click', () => {
     span.classList.toggle('tarefa-concluida');
     span.classList.toggle('line-through');
     span.classList.toggle('opacity-60');
     salvarTarefas(dia, lista);
   });

   btn_remove.addEventListener('click', () => {
     li.remove();
     salvarTarefas(dia, lista);
   });

   li.appendChild(span);
   li.appendChild(btn_remove);
   lista.appendChild(li);
}


function carregarTarefas(dia:string,lista:HTMLUListElement){
  let dadosLocalstorage=localStorage.getItem(`dia:${dia}`)
  if(!dadosLocalstorage) return;
  const stringArray:Array<{texto:string;concluida:boolean}>=JSON.parse(dadosLocalstorage);
   stringArray.forEach((item) => {
  criarTarefas(dia, lista, item.texto, item.concluida);
});
};

document.querySelectorAll('section').forEach((section) => {
  const dia = section.querySelector('h1')?.textContent?.toLowerCase();
  const lista = section.querySelector('.lista-tarefas') as HTMLUListElement;
  if (dia && lista) {
    carregarTarefas(dia, lista);
  }
});

botoesAdd.forEach((botao) => {
  botao.addEventListener("click", () => {
  const section = botao.closest("section");
  if (!section) return;

  const dia = section.querySelector("h1")?.textContent?.toLowerCase(); 
  const input = section.querySelector("input") as HTMLInputElement;
  const lista = section.querySelector(".lista-tarefas") as HTMLUListElement;

  if (input && lista && input.value.trim() !== "" && dia) {
    criarTarefas(dia, lista, input.value);
    input.value = "";
    salvarTarefas(dia, lista);
    };
  });
});
