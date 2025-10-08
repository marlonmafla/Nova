# SQLAlchemy
from sqlalchemy import BigInteger, String, Boolean, DateTime, text, ForeignKey, Integer, Numeric, Enum
from sqlalchemy.orm import Mapped, mapped_column, relationship
# Python
import datetime
import decimal
from typing import List, Optional
# Core
from app.core.database import Base


Enum_Tipo_Documento = Enum('NIT', 'CC', 'CE', 'RC', 'PAS', 'PRC', name='enum_tipo_documento')
Enum_Estado_Compras = Enum('Realizada', 'Anulada', name='enum_estado_compras')
Enum_Tipo_Venta = Enum('Directa', 'Pedido', 'A_Credito', name='enum_tipo_venta')
Enum_Estado_Ventas = Enum(
    'Realizada', 'Anulada', 'Pendiente', 'En_Preparacion', 'Por_Recoger', 'Por_Pagar', 'Pagado', 'Devuelta',
    name='enum_estado_ventas'
)
Enum_Estado_Abonos = Enum('Pendiente', 'Aprobado', 'Rechazado', 'Anulado', name='enum_estado_abonos')
Enum_Tipo_Pago = Enum('Efectivo', 'Transferencia', 'Nota_Credito', name='enum_tipo_pago')
Enum_Estado_Devoluciones = Enum('Realizada', 'Anulada', name='enum_estado_devoluciones')


class RecoveryCodes(Base):
    __tablename__ = 'codigosrecuperacion'

    # Nota: En SQLite, el autoincremento sólo funciona correctamente
    # cuando el tipo es INTEGER y la columna es PRIMARY KEY.
    # Usamos Integer para compatibilidad con SQLite en el flujo de Auth.
    id_sesion: Mapped[int] = mapped_column(
        Integer,
        primary_key=True,
        autoincrement=True
    )
    correo: Mapped[str] = mapped_column(String(40), nullable=False)
    codigo: Mapped[int] = mapped_column(Integer, nullable=False)
    usado: Mapped[bool] = mapped_column(Boolean, nullable=False, server_default=text('false'))
    createat: Mapped[Optional[datetime.datetime]] = mapped_column(DateTime, server_default=text('CURRENT_TIMESTAMP'))
    expiresin: Mapped[Optional[datetime.datetime]] = mapped_column(DateTime, server_default=text('CURRENT_TIMESTAMP'))


class Permissions(Base):
    __tablename__ = 'permisos'

    id_permiso: Mapped[int] = mapped_column(
        BigInteger,
        primary_key=True,
        autoincrement=True
    )
    nombre: Mapped[str] = mapped_column(String(40), nullable=False, unique=True)

    roles_permisos: Mapped[List['RolesPermissions']] = relationship('RolesPermissions', back_populates='permisos')


class Roles(Base):
    __tablename__ = 'roles'

    id_rol: Mapped[int] = mapped_column(
        BigInteger,
        primary_key=True,
        autoincrement=True
    )
    nombre: Mapped[str] = mapped_column(String(40), nullable=False, unique=True)
    estado: Mapped[bool] = mapped_column(Boolean, nullable=False, server_default=text('true'))
    descripcion: Mapped[Optional[str]] = mapped_column(String(100))
    createat: Mapped[Optional[datetime.datetime]] = mapped_column(DateTime, server_default=text('CURRENT_TIMESTAMP'))
    updateat: Mapped[Optional[datetime.datetime]] = mapped_column(DateTime, server_default=text('CURRENT_TIMESTAMP'))

    roles_permisos: Mapped[List['RolesPermissions']] = relationship('RolesPermissions', back_populates='roles')
    usuarios: Mapped[List['Users']] = relationship('Users', back_populates='roles')


class RolesPermissions(Base):
    __tablename__ = 'roles_permisos'

    id_rol_permisos: Mapped[int] = mapped_column(
        BigInteger,
        primary_key=True,
        autoincrement=True
    )
    id_rol: Mapped[int] = mapped_column(BigInteger, ForeignKey('roles.id_rol'))
    id_permiso: Mapped[int] = mapped_column(BigInteger, ForeignKey('permisos.id_permiso'))

    permisos: Mapped['Permissions'] = relationship('Permissions', back_populates='roles_permisos')
    roles: Mapped['Roles'] = relationship('Roles', back_populates='roles_permisos')


class Users(Base):
    __tablename__ = 'usuarios'

    # SQLite requiere INTEGER PRIMARY KEY para autoincremento correcto
    id_usuario: Mapped[int] = mapped_column(
        Integer,
        primary_key=True,
        autoincrement=True
    )
    username: Mapped[str] = mapped_column(String(40), nullable=False, unique=True)
    correo: Mapped[str] = mapped_column(String(40), nullable=False, unique=True)
    clave: Mapped[str] = mapped_column(String(255), nullable=False)
    estado: Mapped[bool] = mapped_column(Boolean, nullable=False, server_default=text('true'))
    id_rol: Mapped[int] = mapped_column(BigInteger, ForeignKey('roles.id_rol'))

    roles: Mapped['Roles'] = relationship('Roles', back_populates='usuarios')


class ProductsCategory(Base):
    __tablename__ = 'categoria_productos'

    codigo_categoria: Mapped[int] = mapped_column(
        BigInteger,
        primary_key=True,
        autoincrement=True
    )
    nombre: Mapped[str] = mapped_column(String(40), nullable=False, unique=True)
    estado: Mapped[bool] = mapped_column(Boolean, nullable=False, server_default=text('true'))

    productos: Mapped[List['Products']] = relationship('Products', back_populates='categoria_productos')


class Brands(Base):
    __tablename__ = 'marcas'

    codigo_marca: Mapped[int] = mapped_column(
        BigInteger,
        primary_key=True,
        autoincrement=True
    )
    nombre: Mapped[str] = mapped_column(String(40), nullable=False, unique=True)

    productos: Mapped[List['Products']] = relationship('Products', back_populates='marcas')


class Sizes(Base):
    __tablename__ = 'tallas'

    codigo_talla: Mapped[int] = mapped_column(
        BigInteger,
        primary_key=True,
        autoincrement=True
    )
    medida: Mapped[str] = mapped_column(String(40), nullable=False, unique=True)

    productos_tallas_colores: Mapped[List['ProductsSizesColors']] = relationship(
        'ProductsSizesColors',
        back_populates='tallas'
    )


class Colors(Base):
    __tablename__ = 'colores'

    codigo_color: Mapped[int] = mapped_column(
        BigInteger,
        primary_key=True,
        autoincrement=True
    )
    codigo_hexadecimal: Mapped[str] = mapped_column(String(40), nullable=False, unique=True)
    nombre: Mapped[str] = mapped_column(String(40), nullable=False, unique=True)

    productos_tallas_colores: Mapped[List['ProductsSizesColors']] = relationship(
        'ProductsSizesColors',
        back_populates='colores'
    )


class Products(Base):
    __tablename__ = 'productos'

    codigo_producto: Mapped[int] = mapped_column(
        BigInteger,
        primary_key=True,
        autoincrement=True
    )
    referencia: Mapped[str] = mapped_column(String(40), nullable=True)
    nombre: Mapped[str] = mapped_column(String(40), nullable=False)
    precio_unitario: Mapped[decimal.Decimal] = mapped_column(Numeric(10, 2), nullable=False)
    margen_detail: Mapped[int] = mapped_column(Integer, server_default=text('20'), nullable=False)
    margen_mayorista: Mapped[int] = mapped_column(Integer, server_default=text('14'), nullable=False)
    estado: Mapped[bool] = mapped_column(Boolean, nullable=False, server_default=text('true'))
    codigo_categoria: Mapped[int] = mapped_column(BigInteger, ForeignKey('categoria_productos.codigo_categoria'))
    codigo_marca: Mapped[int] = mapped_column(BigInteger, ForeignKey('marcas.codigo_marca'))

    categoria_productos: Mapped['ProductsCategory'] = relationship('ProductsCategory', back_populates='productos')
    marcas: Mapped['Brands'] = relationship('Brands', back_populates='productos')
    avatar_productos: Mapped[List['ProductsAvatar']] = relationship('ProductsAvatar', back_populates='productos')
    productos_tallas_colores: Mapped[List['ProductsSizesColors']] = relationship(
        'ProductsSizesColors',
        back_populates='productos'
    )


class ProductsAvatar(Base):
    __tablename__ = 'avatar_productos'

    codigo_avatar: Mapped[int] = mapped_column(
        BigInteger,
        primary_key=True,
        autoincrement=True
    )
    url: Mapped[str] = mapped_column(String(255), nullable=False)
    codigo_producto: Mapped[int] = mapped_column(BigInteger, ForeignKey('productos.codigo_producto'))

    productos: Mapped['Products'] = relationship('Products', back_populates='avatar_productos')


class ProductsSizesColors(Base):
    __tablename__ = 'productos_tallas_colores'

    codigo_ptc: Mapped[int] = mapped_column(
        BigInteger,
        primary_key=True,
        autoincrement=True
    )
    codigo_producto: Mapped[int] = mapped_column(BigInteger, ForeignKey('productos.codigo_producto'))
    codigo_talla: Mapped[int] = mapped_column(BigInteger, ForeignKey('tallas.codigo_talla'))
    codigo_color: Mapped[int] = mapped_column(BigInteger, ForeignKey('colores.codigo_color'))
    stock: Mapped[int] = mapped_column(Integer, nullable=False)

    colores: Mapped['Colors'] = relationship('Colors', back_populates='productos_tallas_colores')
    productos: Mapped['Products'] = relationship('Products', back_populates='productos_tallas_colores')
    tallas: Mapped['Sizes'] = relationship('Sizes', back_populates='productos_tallas_colores')
    compra_productos: Mapped[List['PurchaseProducts']] = relationship(
        'PurchaseProducts',
        back_populates='productos_tallas_colores'
    )
    venta_productos: Mapped[List['SalesProducts']] = relationship(
        'SalesProducts',
        back_populates='productos_tallas_colores'
    )


class Providers(Base):
    __tablename__ = 'proveedores'

    id_proveedor: Mapped[int] = mapped_column(
        BigInteger,
        primary_key=True,
        autoincrement=True
    )
    tipo_persona: Mapped[str] = mapped_column(String(40), nullable=False)
    razon_social: Mapped[str] = mapped_column(String(40), nullable=False, unique=True)
    tipo_documento: Mapped[str] = mapped_column(
        Enum_Tipo_Documento,
        nullable=False
    )
    documento: Mapped[str] = mapped_column(String(20), nullable=False, unique=True)
    contacto: Mapped[Optional[str]] = mapped_column(String(40), nullable=True)
    correo: Mapped[str] = mapped_column(String(40), nullable=False, unique=True)
    telefono: Mapped[str] = mapped_column(String(20), nullable=False)
    pais: Mapped[str] = mapped_column(String(100), nullable=False)
    departamento: Mapped[str] = mapped_column(String(100), nullable=False)
    ciudad: Mapped[str] = mapped_column(String(100), nullable=False)
    direccion: Mapped[str] = mapped_column(String(100), nullable=False)
    estado: Mapped[bool] = mapped_column(Boolean, nullable=False, server_default=text('true'))

    compras: Mapped[List['Purchases']] = relationship('Purchases', back_populates='proveedores')


class Purchases(Base):
    __tablename__ = 'compras'

    codigo_compra: Mapped[int] = mapped_column(
        BigInteger,
        primary_key=True,
        autoincrement=True
    )
    fecha_compra: Mapped[datetime.datetime] = mapped_column(
        DateTime, nullable=False,
        server_default=text('CURRENT_TIMESTAMP')
    )
    fecha_registro: Mapped[datetime.datetime] = mapped_column(
        DateTime, nullable=False,
        server_default=text('CURRENT_TIMESTAMP')
    )
    id_proveedor: Mapped[int] = mapped_column(BigInteger, ForeignKey('proveedores.id_proveedor'))
    estado: Mapped[str] = mapped_column(
        Enum_Estado_Compras,
        nullable=False,
        server_default=text("'Realizada'::enum_estado_compras"))
    total: Mapped[Optional[decimal.Decimal]] = mapped_column(Numeric(10, 2))

    proveedores: Mapped['Providers'] = relationship('Providers', back_populates='compras')
    compra_productos: Mapped[List['PurchaseProducts']] = relationship('PurchaseProducts', back_populates='compras')


class PurchaseProducts(Base):
    __tablename__ = 'compra_productos'
 
    codigo_compra_productos: Mapped[int] = mapped_column(
        BigInteger,
        primary_key=True,
        autoincrement=True
    )
    codigo_compra: Mapped[int] = mapped_column(BigInteger, ForeignKey('compras.codigo_compra'))
    codigo_ptc: Mapped[int] = mapped_column(BigInteger, ForeignKey('productos_tallas_colores.codigo_ptc'))
    precio_unitario: Mapped[int] = mapped_column(Numeric(10, 2), nullable=False)
    cantidad: Mapped[int] = mapped_column(Integer)
    subtotal: Mapped[Optional[decimal.Decimal]] = mapped_column(Numeric(10, 2))

    compras: Mapped['Purchases'] = relationship('Purchases', back_populates='compra_productos')
    productos_tallas_colores: Mapped['ProductsSizesColors'] = relationship(
        'ProductsSizesColors',
        back_populates='compra_productos'
    )


class Clients(Base):
    __tablename__ = 'clientes'

    id_cliente: Mapped[int] = mapped_column(
        BigInteger,
        primary_key=True,
        autoincrement=True
    )
    tipo_documento: Mapped[str] = mapped_column(
        Enum_Tipo_Documento,
        nullable=False
    )
    documento: Mapped[str] = mapped_column(String(20), nullable=False, unique=True)
    nombre: Mapped[str] = mapped_column(String(40), nullable=False)
    apellido: Mapped[str] = mapped_column(String(40), nullable=False)
    telefono: Mapped[str] = mapped_column(String(20), nullable=False)
    correo: Mapped[str] = mapped_column(String(40), nullable=False, unique=True)
    estado: Mapped[bool] = mapped_column(Boolean, nullable=False, server_default=text('true'))
    avatar: Mapped[Optional[str]] = mapped_column(String(255))
    saldo: Mapped[Optional[decimal.Decimal]] = mapped_column(Numeric(10, 2), server_default=text('0'))
    cupo: Mapped[Optional[decimal.Decimal]] = mapped_column(Numeric(10, 2), server_default=text('0'))

    ventas: Mapped[List['Sales']] = relationship('Sales', back_populates='clientes')


class Sales(Base):
    __tablename__ = 'ventas'

    codigo_venta: Mapped[int] = mapped_column(
        BigInteger,
        primary_key=True,
        autoincrement=True
    )
    id_cliente: Mapped[int] = mapped_column(BigInteger, ForeignKey('clientes.id_cliente'))
    fecha_venta: Mapped[datetime.datetime] = mapped_column(
        DateTime,
        nullable=False,
        server_default=text('CURRENT_TIMESTAMP')
    )
    tipo_venta: Mapped[str] = mapped_column(
        Enum_Tipo_Venta,
        nullable=False
    )
    estado: Mapped[str] = mapped_column(Enum_Estado_Ventas, nullable=False)
    total: Mapped[Optional[decimal.Decimal]] = mapped_column(Numeric(10, 2))

    clientes: Mapped['Clients'] = relationship('Clients', back_populates='ventas')
    abonos: Mapped['Payments'] = relationship('Payments', back_populates='ventas')
    devoluciones: Mapped[List['Refunds']] = relationship('Refunds', back_populates='ventas')
    metodos_pago: Mapped[List['PaymentMethods']] = relationship('PaymentMethods', back_populates='ventas')
    venta_productos: Mapped[List['SalesProducts']] = relationship('SalesProducts', back_populates='ventas')


class SalesProducts(Base):
    __tablename__ = 'venta_productos'

    codigo_venta_productos: Mapped[int] = mapped_column(
        BigInteger,
        primary_key=True,
        autoincrement=True
    )
    codigo_venta: Mapped[int] = mapped_column(BigInteger, ForeignKey('ventas.codigo_venta'))
    codigo_ptc: Mapped[int] = mapped_column(BigInteger, ForeignKey('productos_tallas_colores.codigo_ptc'))
    precio_unitario: Mapped[int] = mapped_column(Numeric(10, 2), nullable=False)
    cantidad: Mapped[int] = mapped_column(Integer, nullable=False)
    subtotal: Mapped[Optional[decimal.Decimal]] = mapped_column(Numeric(10, 2))

    productos_tallas_colores: Mapped['ProductsSizesColors'] = relationship(
        'ProductsSizesColors',
        back_populates='venta_productos'
    )
    ventas: Mapped['Sales'] = relationship('Sales', back_populates='venta_productos')
    devolucion_productos: Mapped['RefundsProducts'] = relationship(
        'RefundsProducts',
        back_populates='venta_productos'
    )


class PaymentMethods(Base):
    __tablename__ = 'metodos_pago'

    codigo_pago: Mapped[int] = mapped_column(
        BigInteger,
        primary_key=True,
        autoincrement=True
    )
    codigo_venta: Mapped[int] = mapped_column(BigInteger, ForeignKey('ventas.codigo_venta'))
    tipo_pago: Mapped[str] = mapped_column(Enum_Tipo_Pago, nullable=False)
    total: Mapped[decimal.Decimal] = mapped_column(Numeric(10, 2))

    ventas: Mapped['Sales'] = relationship('Sales', back_populates='metodos_pago')
    transferencias: Mapped['Transfers'] = relationship('Transfers', back_populates='metodos_pago')


class Transfers(Base):
    __tablename__ = 'transferencias'

    codigo_tranferencia: Mapped[int] = mapped_column(
        BigInteger,
        primary_key=True,
        autoincrement=True
    )
    url: Mapped[str] = mapped_column(String(255), nullable=False)
    codigo_pago: Mapped[int] = mapped_column(BigInteger, ForeignKey('metodos_pago.codigo_pago'))

    metodos_pago: Mapped['PaymentMethods'] = relationship('PaymentMethods', back_populates='transferencias')


class Payments(Base):
    __tablename__ = 'abonos'

    codigo_abono: Mapped[int] = mapped_column(
        BigInteger,
        primary_key=True,
        autoincrement=True
    )
    codigo_venta: Mapped[int] = mapped_column(BigInteger, ForeignKey('ventas.codigo_venta'))
    fecha_abono: Mapped[datetime.datetime] = mapped_column(
        DateTime,
        nullable=False,
        server_default=text('CURRENT_TIMESTAMP')
    )
    monto: Mapped[decimal.Decimal] = mapped_column(Numeric(10, 2), nullable=False)
    estado: Mapped[str] = mapped_column(
        Enum_Estado_Abonos,
        nullable=False)

    ventas: Mapped['Sales'] = relationship('Sales', back_populates='abonos')


class Refunds(Base):
    __tablename__ = 'devoluciones'

    codigo_devolucion: Mapped[int] = mapped_column(
        BigInteger,
        primary_key=True,
        autoincrement=True
    )
    codigo_venta: Mapped[int] = mapped_column(BigInteger, ForeignKey('ventas.codigo_venta'))
    fecha_devolucion: Mapped[datetime.datetime] = mapped_column(
        DateTime,
        nullable=False,
        server_default=text('CURRENT_TIMESTAMP')
    )
    estado: Mapped[str] = mapped_column(
        Enum_Estado_Devoluciones,
        nullable=False,
        server_default=text("'Realizada'::enum_estado_devoluciones"))
    total: Mapped[Optional[decimal.Decimal]] = mapped_column(Numeric(10, 2))

    ventas: Mapped['Sales'] = relationship('Sales', back_populates='devoluciones')
    devolucion_productos: Mapped[List['RefundsProducts']] = relationship(
        'RefundsProducts',
        back_populates='devoluciones'
    )


class RefundsProducts(Base):
    __tablename__ = 'devolucion_productos'

    codigo_devolucion_productos: Mapped[int] = mapped_column(
        BigInteger,
        primary_key=True,
        autoincrement=True
    )
    codigo_devolucion: Mapped[int] = mapped_column(BigInteger, ForeignKey('devoluciones.codigo_devolucion'))
    codigo_venta_productos: Mapped[int] = mapped_column(
        BigInteger,
        ForeignKey('venta_productos.codigo_venta_productos')
    )
    precio_unitario: Mapped[int] = mapped_column(Numeric(10, 2), nullable=False)
    cantidad: Mapped[int] = mapped_column(Integer, nullable=False)
    subtotal: Mapped[Optional[decimal.Decimal]] = mapped_column(Numeric(10, 2))

    devoluciones: Mapped['Refunds'] = relationship('Refunds', back_populates='devolucion_productos')
    venta_productos: Mapped['SalesProducts'] = relationship(
        'SalesProducts',
        back_populates='devolucion_productos'
    )
