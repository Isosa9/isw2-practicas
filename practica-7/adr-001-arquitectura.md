
# ADR-001: Selección de arquitectura para la cooperativa de buses

- **Decisión:** Monolito modular con caché, balanceador de carga y réplicas.

## 1. Contexto

La cooperativa de buses cuenta con 50,000 usuarios y presenta picos de venta a las 5:00 a. m. El gerente propone implementar microservicios porque considera que son una tecnología moderna.

Sin embargo, la arquitectura debe seleccionarse según las necesidades reales del sistema y los atributos de calidad que se desean priorizar, no solamente por tendencias tecnológicas.

Los atributos de calidad prioritarios son:

- **Rendimiento:** responder rápidamente durante los picos de venta.
- **Escalabilidad:** soportar el aumento de solicitudes de los usuarios.
- **Disponibilidad:** mantener el sistema operativo durante los horarios de mayor demanda.
- **Mantenibilidad:** facilitar las modificaciones y correcciones del sistema.

## 2. Opciones evaluadas

### Opción 1: Monolito modular

**Ventajas:**
- Permite organizar el sistema en módulos con responsabilidades separadas.
- Tiene menor complejidad de infraestructura.
- Facilita las pruebas y el mantenimiento.
- Permite desarrollar y desplegar el sistema de manera centralizada.

**Desventajas:**
- Los módulos comparten el mismo despliegue.
- No permite escalar cada módulo de forma independiente.

### Opción 2: Microservicios

**Ventajas:**
- Permite escalar servicios de manera independiente.
- Facilita los despliegues separados.
- Permite distribuir responsabilidades entre diferentes equipos.

**Desventajas:**
- Aumenta la complejidad de infraestructura.
- Requiere comunicación y monitoreo entre servicios.
- Puede incrementar los costos de operación y mantenimiento.

### Opción 3: Serverless

**Ventajas:**
- Permite escalar automáticamente según la demanda.
- Reduce la administración de servidores.
- Puede resultar conveniente para cargas variables.

**Desventajas:**
- Genera dependencia del proveedor.
- Puede presentar límites de ejecución.
- Los costos pueden variar según el consumo.

## 3. Decisión

Se selecciona un monolito modular complementado con caché, balanceador de carga y réplicas de aplicación.

Esta alternativa responde a las necesidades del escenario porque el principal desafío es atender muchas solicitudes y consultas repetidas durante los picos de venta.

La caché ayudará a reducir consultas repetitivas. El balanceador distribuirá las solicitudes entre las réplicas de la aplicación.

Las operaciones críticas de compra y disponibilidad de asientos deberán validar la información actualizada en la base de datos para evitar inconsistencias, como vender dos veces el mismo asiento.

No se seleccionan microservicios porque su complejidad operativa inicial no se justifica únicamente por tener 50,000 usuarios.

## 4. Consecuencias

### Consecuencias positivas

- Menor complejidad inicial de desarrollo y operación.
- Mejor organización del código mediante módulos.
- Reducción de consultas repetidas mediante caché.
- Capacidad de atender más solicitudes mediante réplicas.
- Distribución de tráfico mediante un balanceador.

### Consecuencias negativas

- Los módulos comparten el mismo despliegue.
- No se puede escalar cada módulo de forma completamente independiente.
- Es necesario administrar la actualización e invalidación de la caché.
- Se requiere supervisar el rendimiento de las réplicas y la base de datos.

## 5. Diagrama de arquitectura


```mermaid
flowchart TD
    U[Usuarios] --> LB[Balanceador de carga]
    LB --> A1[Aplicación réplica 1]
    LB --> A2[Aplicación réplica 2]
    A1 --> C[Cache compartida]
    A2 --> C
    C -->|Si no existe el dato| DB[(Base de datos)]
    DB -->|Resultado| C
    A1 -->|Ventas y reservas| DB
    A2 -->|Ventas y reservas| DB
```

La caché se utiliza para consultas repetidas. Las operaciones críticas de venta y disponibilidad de asientos consultan la información consistente de la base de datos.


