const togglePassword = document.getElementById('togglePassword')
const password = document.getElementById('password')
const togglePasswordConfirmation = document.getElementById('togglePasswordConfirmation')
const passwordConfirmation = document.getElementById('passwordConfirmation')

togglePassword.addEventListener('click', () => {
    const isHidden = password.type === 'password'
    password.type = isHidden ? 'text' : 'password'
    
})

togglePasswordConfirmation.addEventListener('click', () => {
    const isHidden = passwordConfirmation.type === 'password'
    passwordConfirmation.type = isHidden ? 'text' : 'password'

})