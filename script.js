/* primeiro passo: selecionar os elementos com o DOM */
const form = document.getElementById('cadastroForm')

const inputNome = document.getElementById('nome')
const erroNome = document.getElementById('erro-nome')

const inputMail = document.getElementById('email')
const erroMail = document.getElementById('erro-email')

const inputSenha = document.getElementById('senha')
const erroSenha = document.getElementById('erro-senha')

const inputConfirmarSenha = document.getElementById('confirmar_senha')
const erroConfirmarSenha = document.getElementById('erro-confirmar_senha')

const inputDataEvento = document.getElementById('data_evento')
const erroDataEvento = document.getElementById('erro-data_evento')

const inputParticipantes = document.getElementById('participantes')
const erroParticipantes = document.getElementById('erro-participantes')

/* regex email */
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

/* data mínima = hoje */
const hoje = new Date().toISOString().split('T')[0]
inputDataEvento.min = hoje

/* função principal de validação */
function validarFormulario() {
    let valido = true

    /* valida nome */
    if (inputNome.value.trim() === '') {
        erroNome.textContent = 'O nome é obrigatório'
        valido = false
    } else {
        erroNome.textContent = ''
    }

    /* valida email */
    if (inputMail.value.trim() === '') {
        erroMail.textContent = 'O e-mail é obrigatório'
        valido = false
    } else if (!emailRegex.test(inputMail.value)) {
        erroMail.textContent = 'Formato de e-mail inválido'
        valido = false
    } else {
        erroMail.textContent = ''
    }

    /* valida senha */
    if (inputSenha.value.trim() === '') {
        erroSenha.textContent = 'A senha é obrigatória'
        valido = false
    } else if (inputSenha.value.length < 8) {
        erroSenha.textContent = 'A senha deve ter no mínimo 8 caracteres'
        valido = false
    } else {
        erroSenha.textContent = ''
    }

    /* valida confirmar senha */
    if (inputConfirmarSenha.value.trim() === '') {
        erroConfirmarSenha.textContent = 'Confirme a senha'
        valido = false
    } else if (inputConfirmarSenha.value !== inputSenha.value) {
        erroConfirmarSenha.textContent = 'As senhas não conferem'
        valido = false
    } else {
        erroConfirmarSenha.textContent = ''
    }

    /* valida data do evento */
    if (inputDataEvento.value.trim() === '') {
        erroDataEvento.textContent = 'A data do evento é obrigatória'
        valido = false
    } else {
        const dataSelecionada = new Date(inputDataEvento.value)
        const hoje = new Date()
        hoje.setHours(0, 0, 0, 0)

        if (dataSelecionada < hoje) {
            erroDataEvento.textContent = 'Não é permitido escolher datas anteriores a hoje'
            valido = false
        } else {
            erroDataEvento.textContent = ''
        }
    }

    /* valida participantes */
    if (inputParticipantes.value.trim() === '') {
        erroParticipantes.textContent = 'Informe a quantidade de participantes'
        valido = false
    } else if (Number(inputParticipantes.value) <= 0 < 1 || Number(inputParticipantes.value) > 50) {
        erroParticipantes.textContent = 'Quantidade inválida'
        valido = false
    } else {
        erroParticipantes.textContent = ''
    }

    return valido
}

/* evento de envio */
form.addEventListener('submit', function (event) {

    if (!validarFormulario()) {
        event.preventDefault()
        return
    }

    alert('Cadastro realizado com sucesso')
})