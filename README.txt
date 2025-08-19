Módulo de Registro y Autenticación por Rol – React JS
 Descripción del Proyecto
Este módulo permite el registro y autenticación de usuarios según su rol (cliente o administrador), con validaciones, renderizado condicional y almacenamiento en localStorage. Está desarrollado en React JS como parte de un proyecto académico enfocado en la integración de artefactos del ciclo de vida del software.

Tecnologías Utilizadas
- React JS (componentes funcionales y hooks)
- JavaScript ES6+
- HTML y CSS modularizado
- LocalStorage para persistencia de datos
- Git y GitHub para control de versiones
- Postman (para pruebas previas en backend, si aplica)

Funcionalidades
- Registro de usuarios con validación de campos
- Autenticación por rol (cliente/admin)
- Renderizado condicional de formularios según el rol
- Mensajes de error y éxito personalizados
- Almacenamiento de usuarios en localStorage
- Navegación entre formularios mediante estado (useState)

🗂️ Estructura del Proyecto
📁 src/
├── components/
│   ├── Header.jsx
│   ├── RolSelector.jsx
│   ├── ClienteForm.jsx
│   ├── AdminForm.jsx
│   └── RegistroForm.jsx
├── App.jsx
├── index.js
└── styles/
    ├── header.css
    ├── forms.css
    └── general.css



Relación con Artefactos del Ciclo de Vida
- Historias de usuario: Registro y autenticación diferenciada por rol
- Casos de uso: Validación de datos, persistencia local, navegación condicional
- Mapa mental: Flujo de usuario y componentes del módulo
- Video explicativo: Demostración funcional y técnica del módulo
- Documentación técnica: Evidencias visuales, estructura de carpetas y código comentado
