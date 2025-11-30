# DataTable Component

Componente de tabla altamente configurable y reutilizable para React + TypeScript, construido con TanStack Table v8 y Shadcn/UI.

## Características

- **Búsqueda Global**: Filtra datos en todas las columnas simultáneamente
- **Filtros por Columna**: Filtros personalizados para cada columna
- **Ordenamiento**: Ordena ascendente/descendente en cualquier columna
- **Selección de Filas**: Selección individual y masiva con checkboxes
- **Paginación Avanzada**: Controles completos con tamaño de página configurable
- **Visibilidad de Columnas**: Muestra/oculta columnas dinámicamente
- **Acciones Masivas**: Ejecuta acciones en múltiples filas seleccionadas
- **Exportación de Datos**: Exporta a CSV o JSON
- **Estados de UI**: Loading, empty states personalizables
- **Responsive**: Diseño adaptable a todos los dispositivos
- **Sticky Headers**: Encabezados fijos al hacer scroll
- **TypeScript**: Tipado completo y genérico
- **Accesible**: Cumple con estándares WCAG

## Instalación

El componente ya está incluido en tu proyecto. Asegúrate de tener las dependencias necesarias:

\`\`\`bash
npm install @tanstack/react-table
\`\`\`

## Uso Básico

\`\`\`tsx
import { DataTable } from '@/components/shared/data-table';
import { ColumnDef } from '@tanstack/react-table';

interface User {
id: string;
name: string;
email: string;
role: string;
}

const columns: ColumnDef<User>[] = [
{
accessorKey: 'name',
header: 'Nombre',
},
{
accessorKey: 'email',
header: 'Email',
},
{
accessorKey: 'role',
header: 'Rol',
},
];

function UsersTable() {
const users: User[] = [
{ id: '1', name: 'Juan Pérez', email: 'juan@example.com', role: 'Admin' },
{ id: '2', name: 'María García', email: 'maria@example.com', role: 'User' },
];

return (
<DataTable
      data={users}
      columns={columns}
    />
);
}
\`\`\`

## Configuración Avanzada

### 1. Búsqueda Global

\`\`\`tsx
<DataTable
data={users}
columns={columns}
searchable
searchPlaceholder="Buscar usuarios..."
searchColumn="name" // Columna principal para búsqueda
/>
\`\`\`

### 2. Filtros por Columna

\`\`\`tsx
const columns: ColumnDef<User>[] = [
{
accessorKey: 'role',
header: 'Rol',
filterFn: 'equals', // Función de filtrado
},
];

<DataTable
data={users}
columns={columns}
filterable
filters={[
{
column: 'role',
title: 'Rol',
options: [
{ label: 'Admin', value: 'admin' },
{ label: 'Usuario', value: 'user' },
],
},
]}
/>
\`\`\`

### 3. Selección de Filas

\`\`\`tsx
<DataTable
data={users}
columns={columns}
selectable
onRowSelectionChange={(selectedRows) => {
console.log('Filas seleccionadas:', selectedRows);
}}
/>
\`\`\`

### 4. Acciones Masivas

\`\`\`tsx
<DataTable
data={users}
columns={columns}
selectable
bulkActions={[
{
label: 'Eliminar seleccionados',
onClick: (selectedRows) => {
console.log('Eliminar:', selectedRows);
},
variant: 'destructive',
},
{
label: 'Exportar seleccionados',
onClick: (selectedRows) => {
console.log('Exportar:', selectedRows);
},
},
]}
/>
\`\`\`

### 5. Visibilidad de Columnas

\`\`\`tsx
<DataTable
data={users}
columns={columns}
columnVisibility
defaultColumnVisibility={{
    email: false, // Oculta la columna 'email' por defecto
  }}
/>
\`\`\`

### 6. Paginación Personalizada

\`\`\`tsx
<DataTable
data={users}
columns={columns}
pagination
pageSize={10}
pageSizeOptions={[5, 10, 20, 50]}
/>
\`\`\`

### 7. Exportación de Datos

\`\`\`tsx
<DataTable
  data={users}
  columns={columns}
  exportable
  exportFilename="usuarios"
/>
\`\`\`

### 8. Acciones por Fila

\`\`\`tsx
const columns: ColumnDef<User>[] = [
// ... otras columnas
{
id: 'actions',
header: 'Acciones',
cell: ({ row }) => (

<div className="flex gap-2">
<Button
size="sm"
variant="ghost"
onClick={() => console.log('Editar', row.original)}
>
Editar
</Button>
<Button
size="sm"
variant="ghost"
onClick={() => console.log('Eliminar', row.original)}
>
Eliminar
</Button>
</div>
),
},
];
\`\`\`

### 9. Click en Filas

\`\`\`tsx
<DataTable
data={users}
columns={columns}
onRowClick={(row) => {
console.log('Fila clickeada:', row);
// Navegar a detalle, abrir modal, etc.
}}
/>
\`\`\`

### 10. Estilos Condicionales

\`\`\`tsx
<DataTable
data={users}
columns={columns}
getRowClassName={(row) => {
return row.original.role === 'admin'
? 'bg-blue-50 hover:bg-blue-100'
: '';
}}
/>
\`\`\`

### 11. Estados de Carga y Vacío

\`\`\`tsx
<DataTable
  data={users}
  columns={columns}
  isLoading={isLoadingUsers}
  loadingMessage="Cargando usuarios..."
  emptyMessage="No se encontraron usuarios"
/>
\`\`\`

### 12. Sticky Headers

\`\`\`tsx
<DataTable
  data={users}
  columns={columns}
  stickyHeader
  maxHeight="600px"
/>
\`\`\`

## API Completa

### Props de DataTable

| Prop                      | Tipo                      | Default                | Descripción                         |
| ------------------------- | ------------------------- | ---------------------- | ----------------------------------- |
| `data`                    | `T[]`                     | **requerido**          | Array de datos a mostrar            |
| `columns`                 | `ColumnDef<T>[]`          | **requerido**          | Definición de columnas              |
| `searchable`              | `boolean`                 | `false`                | Habilita búsqueda global            |
| `searchPlaceholder`       | `string`                  | `"Buscar..."`          | Placeholder del input de búsqueda   |
| `searchColumn`            | `string`                  | -                      | Columna principal para búsqueda     |
| `filterable`              | `boolean`                 | `false`                | Habilita filtros por columna        |
| `filters`                 | `DataTableFilter[]`       | `[]`                   | Configuración de filtros            |
| `selectable`              | `boolean`                 | `false`                | Habilita selección de filas         |
| `onRowSelectionChange`    | `(rows: T[]) => void`     | -                      | Callback cuando cambia la selección |
| `bulkActions`             | `BulkAction<T>[]`         | `[]`                   | Acciones masivas disponibles        |
| `pagination`              | `boolean`                 | `true`                 | Habilita paginación                 |
| `pageSize`                | `number`                  | `10`                   | Tamaño de página inicial            |
| `pageSizeOptions`         | `number[]`                | `[10, 20, 30, 40, 50]` | Opciones de tamaño de página        |
| `columnVisibility`        | `boolean`                 | `false`                | Habilita control de visibilidad     |
| `defaultColumnVisibility` | `Record<string, boolean>` | `{}`                   | Visibilidad inicial de columnas     |
| `exportable`              | `boolean`                 | `false`                | Habilita exportación                |
| `exportFilename`          | `string`                  | `"data"`               | Nombre del archivo exportado        |
| `onRowClick`              | `(row: T) => void`        | -                      | Callback al hacer click en fila     |
| `getRowClassName`         | `(row: Row<T>) => string` | -                      | Función para clases CSS por fila    |
| `isLoading`               | `boolean`                 | `false`                | Estado de carga                     |
| `loadingMessage`          | `string`                  | `"Cargando..."`        | Mensaje durante carga               |
| `emptyMessage`            | `string`                  | `"No hay datos"`       | Mensaje cuando no hay datos         |
| `stickyHeader`            | `boolean`                 | `false`                | Encabezados fijos                   |
| `maxHeight`               | `string`                  | -                      | Altura máxima de la tabla           |
| `className`               | `string`                  | -                      | Clases CSS adicionales              |

### Tipos TypeScript

#### DataTableFilter

\`\`\`typescript
interface DataTableFilter {
column: string;
title: string;
options: {
label: string;
value: string;
icon?: React.ComponentType<{ className?: string }>;
}[];
}
\`\`\`

#### BulkAction

\`\`\`typescript
interface BulkAction<T> {
label: string;
onClick: (selectedRows: T[]) => void;
icon?: React.ReactNode;
variant?: 'default' | 'destructive' | 'outline' | 'secondary' | 'ghost' | 'link';
disabled?: boolean;
}
\`\`\`

## Ejemplos Completos

### Ejemplo 1: Tabla de Usuarios con Todas las Funcionalidades

\`\`\`tsx
import { DataTable } from '@/components/shared/data-table';
import { ColumnDef } from '@tanstack/react-table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { MoreHorizontal, Pencil, Trash } from 'lucide-react';

interface User {
id: string;
name: string;
email: string;
role: 'admin' | 'user' | 'guest';
status: 'active' | 'inactive';
createdAt: string;
}

const columns: ColumnDef<User>[] = [
{
accessorKey: 'name',
header: 'Nombre',
cell: ({ row }) => (

<div className="font-medium">{row.getValue('name')}</div>
),
},
{
accessorKey: 'email',
header: 'Email',
},
{
accessorKey: 'role',
header: 'Rol',
cell: ({ row }) => {
const role = row.getValue('role') as string;
return (
<Badge variant={role === 'admin' ? 'default' : 'secondary'}>
{role}
</Badge>
);
},
filterFn: 'equals',
},
{
accessorKey: 'status',
header: 'Estado',
cell: ({ row }) => {
const status = row.getValue('status') as string;
return (
<Badge variant={status === 'active' ? 'default' : 'destructive'}>
{status === 'active' ? 'Activo' : 'Inactivo'}
</Badge>
);
},
filterFn: 'equals',
},
{
accessorKey: 'createdAt',
header: 'Fecha de Creación',
cell: ({ row }) => {
return new Date(row.getValue('createdAt')).toLocaleDateString('es-ES');
},
},
{
id: 'actions',
header: 'Acciones',
cell: ({ row }) => (
<div className="flex gap-2">
<Button
size="sm"
variant="ghost"
onClick={() => console.log('Editar', row.original)}
>
<Pencil className="h-4 w-4" />
</Button>
<Button
size="sm"
variant="ghost"
onClick={() => console.log('Eliminar', row.original)}
>
<Trash className="h-4 w-4" />
</Button>
</div>
),
},
];

function UsersTable() {
const users: User[] = [
{
id: '1',
name: 'Juan Pérez',
email: 'juan@example.com',
role: 'admin',
status: 'active',
createdAt: '2024-01-15',
},
// ... más usuarios
];

return (

<div className="space-y-4">
<div className="flex items-center justify-between">
<h2 className="text-2xl font-bold">Usuarios</h2>
<Button>Agregar Usuario</Button>
</div>

      <DataTable
        data={users}
        columns={columns}
        searchable
        searchPlaceholder="Buscar por nombre o email..."
        searchColumn="name"
        filterable
        filters={[
          {
            column: 'role',
            title: 'Rol',
            options: [
              { label: 'Admin', value: 'admin' },
              { label: 'Usuario', value: 'user' },
              { label: 'Invitado', value: 'guest' },
            ],
          },
          {
            column: 'status',
            title: 'Estado',
            options: [
              { label: 'Activo', value: 'active' },
              { label: 'Inactivo', value: 'inactive' },
            ],
          },
        ]}
        selectable
        bulkActions={[
          {
            label: 'Eliminar seleccionados',
            onClick: (rows) => console.log('Eliminar', rows),
            variant: 'destructive',
          },
          {
            label: 'Exportar seleccionados',
            onClick: (rows) => console.log('Exportar', rows),
          },
        ]}
        columnVisibility
        exportable
        exportFilename="usuarios"
        onRowClick={(row) => console.log('Ver detalle', row)}
        getRowClassName={(row) =>
          row.original.status === 'inactive' ? 'opacity-50' : ''
        }
      />
    </div>

);
}
\`\`\`

### Ejemplo 2: Tabla de Productos con Imágenes

\`\`\`tsx
interface Product {
id: string;
image: string;
name: string;
category: string;
price: number;
stock: number;
}

const columns: ColumnDef<Product>[] = [
{
accessorKey: 'image',
header: 'Imagen',
cell: ({ row }) => (
<img
src={row.getValue('image') || "/placeholder.svg"}
alt={row.getValue('name')}
className="h-10 w-10 rounded object-cover"
/>
),
},
{
accessorKey: 'name',
header: 'Producto',
},
{
accessorKey: 'category',
header: 'Categoría',
filterFn: 'equals',
},
{
accessorKey: 'price',
header: 'Precio',
cell: ({ row }) => {
const price = parseFloat(row.getValue('price'));
return new Intl.NumberFormat('es-ES', {
style: 'currency',
currency: 'EUR',
}).format(price);
},
},
{
accessorKey: 'stock',
header: 'Stock',
cell: ({ row }) => {
const stock = row.getValue('stock') as number;
return (
<Badge variant={stock > 0 ? 'default' : 'destructive'}>
{stock} unidades
</Badge>
);
},
},
];
\`\`\`

## Integración con TanStack Query

\`\`\`tsx
import { useQuery } from '@tanstack/react-query';
import { DataTable } from '@/components/shared/data-table';

function UsersTableWithQuery() {
const { data: users, isLoading } = useQuery({
queryKey: ['users'],
queryFn: fetchUsers,
});

return (
<DataTable
data={users ?? []}
columns={columns}
isLoading={isLoading}
loadingMessage="Cargando usuarios..."
/>
);
}
\`\`\`

## Integración con Zustand

\`\`\`tsx
import { useUsersStore } from '@/stores/users-store';
import { DataTable } from '@/components/shared/data-table';

function UsersTableWithStore() {
const users = useUsersStore((state) => state.users);
const deleteUsers = useUsersStore((state) => state.deleteUsers);

return (
<DataTable
data={users}
columns={columns}
selectable
bulkActions={[
{
label: 'Eliminar seleccionados',
onClick: (selectedRows) => {
const ids = selectedRows.map((row) => row.id);
deleteUsers(ids);
},
variant: 'destructive',
},
]}
/>
);
}
\`\`\`

## Personalización de Estilos

### Estilos Globales

Puedes personalizar los estilos de la tabla modificando las clases de Tailwind:

\`\`\`tsx
<DataTable
  data={users}
  columns={columns}
  className="border-2 border-primary rounded-lg"
/>
\`\`\`

### Estilos por Fila

\`\`\`
<DataTable
data={users}
columns={columns}
getRowClassName={(row) => {
if (row.original.priority === 'high') return 'bg-red-50';
if (row.original.priority === 'medium') return 'bg-yellow-50';
return 'bg-green-50';
}}
/>
\`\`\`

## Mejores Prácticas

1. **Memoiza las columnas**: Usa `useMemo` para evitar re-renders innecesarios

\`\`\`
const columns = useMemo<ColumnDef<User>[]>(
() => [
// ... definición de columnas
],
[]
);
\`\`\`

2. **Usa tipos genéricos**: Aprovecha TypeScript para type-safety

\`\`\`
interface User {
id: string;
name: string;
}

const columns: ColumnDef<User>[] = [
// TypeScript te ayudará con autocompletado
];
\`\`\`

3. **Separa la lógica**: Crea hooks personalizados para lógica compleja

\`\`\`
function useUsersTable() {
const { data, isLoading } = useQuery(['users'], fetchUsers);

const handleDelete = (ids: string[]) => {
// lógica de eliminación
};

return { data, isLoading, handleDelete };
}
\`\`\`

4. **Optimiza el rendimiento**: Para grandes datasets, considera virtualización

5. **Accesibilidad**: Asegúrate de que la tabla sea navegable por teclado

## Troubleshooting

### La búsqueda no funciona

Asegúrate de que la columna especificada en `searchColumn` existe en tus datos.

### Los filtros no aparecen

Verifica que hayas habilitado `filterable={true}` y que las columnas tengan `filterFn` definido.

### La exportación no incluye todas las columnas

Por defecto, solo se exportan las columnas visibles. Ajusta la visibilidad de columnas antes de exportar.

### La tabla no es responsive

Envuelve la tabla en un contenedor con scroll horizontal:

\`\`\`tsx

<div className="overflow-x-auto">
  <DataTable {...props} />
</div>
\`\`\`

## Contribuir

Si encuentras bugs o tienes sugerencias de mejora, por favor crea un issue o pull request.

## Licencia

Este componente es parte de tu proyecto y sigue la misma licencia.
