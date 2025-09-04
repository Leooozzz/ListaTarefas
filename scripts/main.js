var botoesAdd = document.querySelectorAll('.btn-adicionar');
function salvarTarefas(dia, lista) {
    var tarefas = [];
    lista.querySelectorAll('li').forEach(function (item) {
        var itemspan = item.querySelector('span');
        var texto = itemspan ? itemspan.textContent || "" : "";
        var objectpush = { texto: texto, concluida: (itemspan === null || itemspan === void 0 ? void 0 : itemspan.classList.contains('line-through')) || false };
        tarefas.push(objectpush);
    });
    localStorage.setItem("dia:".concat(dia), JSON.stringify(tarefas));
}
;
function criarTarefas(dia, lista, texto, concluida) {
    if (concluida === void 0) { concluida = false; }
    var li = document.createElement('li');
    li.className = 'bg-white text-black p-2 rounded shadow flex justify-between items-center';
    var span = document.createElement('span');
    span.textContent = texto;
    if (concluida) {
        span.classList.add('tarefa-concluida', 'line-through', 'opacity-60');
    }
    var btn_remove = document.createElement('button');
    btn_remove.textContent = '🗑️';
    btn_remove.className = 'ml-2 text-red-500 font-bold';
    span.addEventListener('click', function () {
        span.classList.toggle('tarefa-concluida');
        span.classList.toggle('line-through');
        span.classList.toggle('opacity-60');
        salvarTarefas(dia, lista);
    });
    btn_remove.addEventListener('click', function () {
        li.remove();
        salvarTarefas(dia, lista);
    });
    li.appendChild(span);
    li.appendChild(btn_remove);
    lista.appendChild(li);
}
function carregarTarefas(dia, lista) {
    var dadosLocalstorage = localStorage.getItem("dia:".concat(dia));
    if (!dadosLocalstorage)
        return;
    var stringArray = JSON.parse(dadosLocalstorage);
    stringArray.forEach(function (item) {
        criarTarefas(dia, lista, item.texto, item.concluida);
    });
}
;
document.querySelectorAll('section').forEach(function (section) {
    var _a, _b;
    var dia = (_b = (_a = section.querySelector('h1')) === null || _a === void 0 ? void 0 : _a.textContent) === null || _b === void 0 ? void 0 : _b.toLowerCase();
    var lista = section.querySelector('.lista-tarefas');
    if (dia && lista) {
        carregarTarefas(dia, lista);
    }
});
botoesAdd.forEach(function (botao) {
    botao.addEventListener("click", function () {
        var _a, _b;
        var section = botao.closest("section");
        if (!section)
            return;
        var dia = (_b = (_a = section.querySelector("h1")) === null || _a === void 0 ? void 0 : _a.textContent) === null || _b === void 0 ? void 0 : _b.toLowerCase();
        var input = section.querySelector("input");
        var lista = section.querySelector(".lista-tarefas");
        if (input && lista && input.value.trim() !== "" && dia) {
            criarTarefas(dia, lista, input.value);
            input.value = "";
            salvarTarefas(dia, lista);
        }
        ;
    });
});
