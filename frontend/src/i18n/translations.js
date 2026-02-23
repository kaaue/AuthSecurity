// src/i18n/translations.js
// All UI strings in Portuguese (pt) and English (en)

const translations = {
  pt: {
    // Navigation
    login: 'Entrar',
    register: 'Cadastrar',
    logout: 'Sair',

    // Login Page
    loginTitle: 'Bem-vindo de volta',
    loginSubtitle: 'Entre com sua conta para continuar',
    loginButton: 'Entrar',
    loginLoading: 'Entrando...',
    noAccount: 'Não tem uma conta?',
    createAccount: 'Criar conta',

    // Register Page
    registerTitle: 'Criar conta',
    registerSubtitle: 'Preencha os dados para se cadastrar',
    registerButton: 'Criar conta',
    registerLoading: 'Criando conta...',
    hasAccount: 'Já tem uma conta?',
    backToLogin: 'Fazer login',

    // Fields
    fullName: 'Nome completo',
    email: 'E-mail',
    password: 'Senha',
    confirmPassword: 'Confirmar senha',

    // Placeholders
    fullNamePlaceholder: 'Seu nome completo',
    emailPlaceholder: 'seu@email.com',
    passwordPlaceholder: 'Mínimo 8 caracteres',
    confirmPasswordPlaceholder: 'Repita a senha',

    // Validation
    fullNameRequired: 'Nome é obrigatório',
    fullNameMin: 'Nome deve ter ao menos 2 caracteres',
    emailRequired: 'E-mail é obrigatório',
    emailInvalid: 'E-mail inválido',
    passwordRequired: 'Senha é obrigatória',
    passwordMin: 'Senha deve ter ao menos 8 caracteres',
    confirmPasswordRequired: 'Confirmação de senha é obrigatória',
    passwordsMismatch: 'As senhas não coincidem',

    // Dashboard
    dashboardTitle: 'Dashboard',
    dashboardWelcome: 'Olá',
    dashboardSubtitle: 'Você está autenticado com sucesso.',
    dashboardRole: 'Função',
    dashboardEmail: 'E-mail',
    dashboardToken: 'Token JWT',
    dashboardTokenHint: 'Este token é usado em todas as requisições autenticadas.',
    dashboardLogout: 'Sair da conta',

    // Errors
    errorGeneric: 'Algo deu errado. Tente novamente.',
    errorNetwork: 'Erro de conexão. Verifique se o servidor está rodando.',
  },

  en: {
    // Navigation
    login: 'Login',
    register: 'Register',
    logout: 'Logout',

    // Login Page
    loginTitle: 'Welcome back',
    loginSubtitle: 'Sign in to your account to continue',
    loginButton: 'Sign in',
    loginLoading: 'Signing in...',
    noAccount: "Don't have an account?",
    createAccount: 'Create account',

    // Register Page
    registerTitle: 'Create account',
    registerSubtitle: 'Fill in your details to get started',
    registerButton: 'Create account',
    registerLoading: 'Creating account...',
    hasAccount: 'Already have an account?',
    backToLogin: 'Sign in',

    // Fields
    fullName: 'Full name',
    email: 'Email',
    password: 'Password',
    confirmPassword: 'Confirm password',

    // Placeholders
    fullNamePlaceholder: 'Your full name',
    emailPlaceholder: 'you@email.com',
    passwordPlaceholder: 'Minimum 8 characters',
    confirmPasswordPlaceholder: 'Repeat your password',

    // Validation
    fullNameRequired: 'Full name is required',
    fullNameMin: 'Name must be at least 2 characters',
    emailRequired: 'Email is required',
    emailInvalid: 'Invalid email address',
    passwordRequired: 'Password is required',
    passwordMin: 'Password must be at least 8 characters',
    confirmPasswordRequired: 'Please confirm your password',
    passwordsMismatch: 'Passwords do not match',

    // Dashboard
    dashboardTitle: 'Dashboard',
    dashboardWelcome: 'Hello',
    dashboardSubtitle: 'You are successfully authenticated.',
    dashboardRole: 'Role',
    dashboardEmail: 'Email',
    dashboardToken: 'JWT Token',
    dashboardTokenHint: 'This token is used in all authenticated requests.',
    dashboardLogout: 'Sign out',

    // Errors
    errorGeneric: 'Something went wrong. Please try again.',
    errorNetwork: 'Connection error. Check if the server is running.',
  }
}

export default translations
