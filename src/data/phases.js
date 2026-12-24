const names = [
 ["A visita inesperada","Dona Célia","“Eu ouvi um barulho aí!”","#f9b5a7","#5c477d","#47354b","chinelo","abajur","cueca"],
 ["O elevador travado","Síndica Marta","“O elevador parou... e eu também!”","#a9d7ef","#445c87","#343b55","caixa","lustre","chave"],
 ["A festa surpresa","Tia Nair","“Surpresa! Inclusive para você!”","#ffcf9c","#8a527c","#48324e","balão","confete","gravata"],
 ["O áudio vazado","Dra. Vera","“Esse áudio chegou no grupo da família!”","#b7e4c7","#52796f","#354f52","celular","drone","fone"],
 ["A lavanderia","Lúcia do 302","“Essa meia não é minha!”","#d7c6f5","#6c5b7b","#43364f","cesto","varal","meia"],
 ["O churrasco","Michele","“Quem deixou a churrasqueira acesa?”","#ffc857","#9b5d45","#593d32","grelha","fumaça","espeto"],
 ["A reunião online","Chefa Roberta","“Sua câmera está ligada!”","#bde0fe","#4a6580","#303c55","cabo","webcam","gravata"],
 ["O hotel fazenda","Dona Berenice","“O cavalo contou tudo!”","#cdeac0","#628b55","#3f563e","feno","placa","ferradura"],
 ["A aula de dança","Professora Sol","“Esse passo não estava no roteiro!”","#ffc8dd","#9d4e78","#56324e","sapato","bola","leque"],
 ["O karaokê","Cantora Jô","“A letra era outra, querido!”","#cdb4db","#6d597a","#3c3150","microfone","caixa de som","disco"],
 ["A praia","Guarda Marisa","“Cadê o dono desse guarda-sol?”","#90e0ef","#277da1","#22577a","boia","gaivota","óculos"],
 ["O acampamento","Escoteira Bia","“Tem alguém na barraca errada!”","#b7e4c7","#386641","#283618","mochila","galho","lanterna"],
 ["O ensaio teatral","Diretora Cléo","“Você entrou na cena errada!”","#e0aaff","#7b2cbf","#3c096c","cenário","holofote","máscara"],
 ["A feira geek","Cosplayer Nina","“Seu disfarce está ao contrário!”","#a0c4ff","#4361a8","#28365c","controle","drone","crachá"],
 ["O cruzeiro","Capitã Rosa","“Todos para o convés... agora!”","#caf0f8","#0077b6","#023e8a","boia","gaivota","bússola"],
 ["O consultório","Dra. Paula","“Próximo! E sem desculpas!”","#f1c0e8","#9368a8","#4a3a59","banco","luminária","curativo"],
 ["A loja de fantasias","Vendedora Cris","“A troca é só com etiqueta!”","#ffd6a5","#bc6c25","#6f4518","manequim","cabide","máscara"],
 ["O casamento","Madrinha Fátima","“Alguém pegou o buquê errado!”","#ffc2d1","#a44a70","#63334e","presente","arco","flor"],
 ["O reality show","Apresentadora Laila","“Você está ao vivo!”","#c8b6ff","#6247aa","#34265f","câmera","holofote","microfone"],
 ["A academia","Personal Dani","“Sem fugir do treino!”","#bde0fe","#3a86a8","#24445c","halter","corda","toalha"],
 ["O museu","Curadora Elisa","“Não toque na exposição!”","#e9edc9","#6b705c","#414833","pedestal","laser","luva"],
 ["A pizzaria","Chef Gi","“Quem pediu meia confusão?”","#ffdab9","#cb6b45","#633b2e","caixa","prato","avental"],
 ["O escritório","Diretora Sônia","“A planilha não mente!”","#cddafd","#596b9a","#303b60","arquivo","drone","gravata"],
 ["O parque","Monitora Lu","“A fila começa lá atrás!”","#b7e4c7","#40916c","#24553f","banco","pipa","boné"],
 ["A convenção","Organizadora Mel","“Seu crachá diz visitante!”","#fbc4ab","#c46b87","#683d56","caixa","balão","pulseira"],
 ["O spa","Massagista Rute","“A toalha é para usar!”","#f7d6e0","#a06b82","#593d4a","óleo","vapor","chinelo"],
 ["A estação","Fiscal Cida","“Esse trem não espera romance!”","#c0fdff","#3a7185","#29434e","mala","placa","bilhete"],
 ["O condomínio","Porteira Neide","“Eu vi tudo pelas câmeras!”","#e4c1f9","#735d9b","#42365e","vaso","drone","chaveiro"],
 ["A premiação","Jornalista Rita","“Pode explicar esse figurino?”","#ffe5a5","#a76d45","#573c36","troféu","flash","gravata"],
 ["O último flagra","Delegada Val","“Acabou a brincadeira. É a saída!”","#ffafcc","#8d3b62","#43243b","cone","helicóptero","algema"]
];
const obstacleNames = [["chinelo","abajur"],["caixa","lustre"],["balão","confete"],["celular","drone"],["cesto","varal"],["grelha","fumaça"],["cabo","webcam"],["feno","placa"],["sapato","bola"],["microfone","caixa de som"],["boia","gaivota"],["mochila","galho"],["cenário","holofote"],["controle","drone"],["boia","gaivota"],["banco","luminária"],["manequim","cabide"],["presente","arco"],["câmera","holofote"],["halter","corda"],["pedestal","laser"],["caixa","prato"],["arquivo","drone"],["banco","pipa"],["caixa","balão"],["óleo","vapor"],["mala","placa"],["vaso","drone"],["troféu","flash"],["cone","helicóptero"]];
export const phases = names.map((n,i)=>({
 id:i+1,title:n[0],chaser:n[1],intro:n[2],sky:n[3],buildings:n[4],ground:n[5],
 groundObstacle:obstacleNames[i][0],airObstacle:obstacleNames[i][1],collectible:n[6],
 story:`${n[0]}: uma confusão digna de novela.`,duration:45
}));