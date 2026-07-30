import criarUsuario, {validarIdade} from "./usuario.js"

const nome = "wilson"
const idade = 17

console.log(criarUsuario(nome, idade))

console.log(validarIdade(idade))