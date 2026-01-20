import React from "react";
import { Routes, Route } from "react-router-dom";
import Login from "../feature/landing/pages/auth/login.jsx";
import Register from "../feature/landing/pages/auth/register.jsx";
import Dashboard from "../feature/dashboard/dashboard.jsx";
import Compras from "../feature/dashboard/pages/compras/compras.jsx";
import OrdenCompra from "../feature/dashboard/pages/compras/pages/ordenCompra/ordenCompra.jsx";
import RemisionCompra from "../feature/dashboard/pages/compras/pages/remisionCompra/remisionCompra.jsx";
import Configuracion from "../feature/dashboard/pages/configuracion/configuracion.jsx";
import Roles from "../feature/dashboard/pages/configuracion/pages/roles/roles.jsx";
import Existencias from "../feature/dashboard/pages/existencias/existencias.jsx";
import Bodegas from "../feature/dashboard/pages/existencias/pages/bodegas/bodegas.jsx";
import Productos from "../feature/dashboard/pages/existencias/pages/productos/productos.jsx";
import Traslados from "../feature/dashboard/pages/existencias/pages/traslados/traslados.jsx";
import Ventas from "../feature/dashboard/pages/ventas/ventas.jsx";
import Clientes from "../feature/dashboard/pages/ventas/pages/clientes/clientes.jsx";
import Cotizaciones from "../feature/dashboard/pages/ventas/pages/cotizaciones/cotizaciones.jsx";
import Ordenes from "../feature/dashboard/pages/ventas/pages/ordenes/ordenes.jsx";
import PagosAbonos from "../feature/dashboard/pages/ventas/pages/pagosAbonos/pagosAbonos.jsx";
import Home from "../feature/dashboard/pages/home/home.jsx";
import Usuarios from "../feature/dashboard/pages/usuarios/usuarios.jsx";
import Proveedor from "../feature/dashboard/pages/compras/pages/proveedor/proveedor.jsx";
import RemisionesVenta from "../feature/dashboard/pages/ventas/pages/remisionesVenta/remisionesVenta.jsx";




const RoutesModules = () => {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/register" element={<Register />} />

      <Route path="/dashboard" element={<Dashboard />}>
        <Route path="compras" element={<Compras />}>
          <Route path="ordenCompra" element={<OrdenCompra />} />
          <Route path="proveedor" element={<Proveedor />} />
          <Route path="remisionCompra" element={<RemisionCompra />} />
        </Route>

        <Route path="configuracion" element={<Configuracion />}>
          <Route path="roles" element={<Roles />} />
        </Route>

        <Route path="existencias" element={<Existencias />}>
          <Route path="bodegas" element={<Bodegas />} />
          <Route path="productos" element={<Productos />} />
          <Route path="traslados" element={<Traslados />} />
        </Route>

        <Route path="ventas" element={<Ventas />}>
          <Route path="clientes" element={<Clientes />} />
          <Route path="cotizaciones" element={<Cotizaciones />} />
          <Route path="ordenes" element={<Ordenes />} />
          <Route path="pagosAbonos" element={<PagosAbonos />} />
          <Route path="remisionesVenta" element={<RemisionesVenta />} />
        </Route>

        <Route path="home" element={<Home />} />
        <Route path="usuarios" element={<Usuarios />} />
      </Route>
    </Routes>
  );
};

export default RoutesModules;
