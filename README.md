# Yu-Gi-Oh! Card Manager

Una aplicación web completa para gestionar cartas de Yu-Gi-Oh!, construida con Next.js, TypeScript y Tailwind CSS. Permite explorar la base de datos de cartas, crear cartas personalizadas con validación de formularios y construir decks personalizados.

## Características

- **Exploración de Cartas**: Navega por miles de cartas de Yu-Gi-Oh! con detalles completos
- **Agregar Cartas Personalizadas**: Diseña tus propias cartas con validación completa usando React Hook Form y Zod, incluyendo subida de imágenes desde tu computador
- **Eliminar Cartas Personalizadas**: Opción para eliminar cartas creadas por el usuario
- **Constructor de Decks Avanzado**: Construye y gestiona decks de hasta 60 cartas con límite de 3 copias por carta, estadísticas en tiempo real y función de vaciar deck
- **Interfaz Responsiva**: Diseño moderno y adaptable a dispositivos móviles con estilo anime vibrante
- **Navegación Global**: Barra de navegación fija con botón de regreso al inicio en todas las páginas
- **API Integration**: Integración con la API oficial de Yu-Gi-Oh! (YGOPRODeck)

## Tecnologías Utilizadas

- **Framework**: Next.js 16 con App Router
- **Lenguaje**: TypeScript
- **Estilos**: Tailwind CSS
- **Validación**: React Hook Form + Zod
- **HTTP Client**: Axios
- **API**: YGOPRODeck API

## Instalación y Configuración

1. Clona el repositorio:
```bash
git clone <url-del-repositorio>
cd cartas
```

2. Instala las dependencias:
```bash
npm install
```

3. Configura las variables de entorno:
Crea un archivo `.env.local` en la raíz del proyecto:
```env
NEXT_PUBLIC_YUGIOH_API_URL=https://db.ygoprodeck.com/api/v7
```

4. Ejecuta el servidor de desarrollo:
```bash
npm run dev
```

5. Abre [http://localhost:3000](http://localhost:3000) en tu navegador.

## Uso

### Explorar Cartas
- Ve a la página `/cards` para ver una lista de cartas disponibles
- Haz clic en cualquier carta para ver detalles completos

### Agregar Cartas Personalizadas
- Navega a `/create` para acceder al formulario de creación
- Completa los campos requeridos con validación en tiempo real
- Sube una imagen desde tu computador para la carta
- Las cartas se guardan localmente en el navegador

### Construir Decks
- Accede a `/deck` para el constructor de decks avanzado
- Agrega cartas desde la lista disponible (máximo 3 copias por carta)
- Visualiza estadísticas en tiempo real (total cartas, cartas únicas, espacios libres)
- Elimina cartas individuales o vacía todo el deck
- Gestiona hasta 60 cartas por deck

## Estructura del Proyecto

```
app/
├── components/          # Componentes reutilizables
│   ├── Card.tsx        # Componente para mostrar cartas
│   └── CardForm.tsx    # Formulario con validación
├── cards/              # Páginas de cartas
│   ├── page.tsx        # Lista de cartas
│   └── [id]/           # Detalle de carta específica
├── create/             # Página de creación de cartas
├── deck/               # Constructor de decks
├── layout.tsx          # Layout principal
└── page.tsx            # Página de inicio

types/
└── card.ts             # Tipos TypeScript para cartas
```

## Despliegue

### En Vercel

1. Ve a [Vercel](https://vercel.com) y conecta tu cuenta de GitHub
2. Importa el repositorio: `https://github.com/Acrokx/Despliegue`
3. Configura las variables de entorno en Vercel:
   ```
   NEXT_PUBLIC_YUGIOH_API_URL=https://db.ygoprodeck.com/api/v7
   ```
4. Despliega automáticamente con un clic
5. ¡Tu aplicación estará live en segundos!

**URL de Producción**: Una vez desplegado, Vercel te dará una URL como `https://despliegue.vercel.app`

### Construcción Local

```bash
npm run build
npm start
```

## API Reference

La aplicación utiliza la API de YGOPRODeck:
- Base URL: `https://db.ygoprodeck.com/api/v7`
- Endpoint principal: `/cardinfo.php`

## Contribución

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/nueva-funcionalidad`)
3. Commit tus cambios (`git commit -am 'Agrega nueva funcionalidad'`)
4. Push a la rama (`git push origin feature/nueva-funcionalidad`)
5. Abre un Pull Request

## Licencia

Este proyecto está bajo la Licencia MIT.

## Autor

Proyecto desarrollado como parte de un curso de desarrollo web full-stack.
