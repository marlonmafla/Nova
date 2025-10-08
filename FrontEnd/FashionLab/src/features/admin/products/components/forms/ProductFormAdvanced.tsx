import React, { useState, useRef, useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Icon } from '@iconify/react';
import { IProductsModel } from '../../models/IProductsModel';
import { productsApi } from '@/services/api';
import { categoryStore } from '@/features/admin/category/context/categoryStore';
import { brandsStore } from '@/features/admin/brands/context/BrandsStore';
import { sizesStore } from '@/features/admin/sizes/context/SizesStoreNew';
import { colorsStore } from '@/features/admin/colors/context/ColorsStore';
import { useLocalProducts } from '@/hooks/useLocalProducts';
import { getDataService } from '@/shared/services/getDataService';

interface ProductFormAdvancedProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (product: IProductsModel) => void;
  product?: IProductsModel | null;
  mode: 'create' | 'edit';
}

const ProductFormAdvanced: React.FC<ProductFormAdvancedProps> = ({
  isOpen,
  onClose,
  onSubmit,
  product,
  mode
}) => {
  const [formData, setFormData] = useState<IProductsModel>({
    codigo_productos: '',
    nombre: '',
    descripcion: '',
    precio_unitario: 0,
    precio_descuento: 0,
    stock: 0,
    stock_minimo: 5,
    margen_detail: 0,
    margen_mayorista: 0,
    tipo_venta: 'detalle',
    estado: 'activo',
    codigo_marca: 0,
    codigo_categoria: 0,
    codigo_talla: 0,
    codigo_color: 0,
    referencia: '',
    imagen_url: '',
    imagenes: [],
    peso: 0,
    destacado: false,
    descuento_porcentaje: 0,
    tags: []
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [currentStep, setCurrentStep] = useState(1);
  const [imagePreview, setImagePreview] = useState<string>('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  // ========== OPCIONES VIA STORES (Zustand) ==========
  const {
    getCategories,
    categoriesList,
  } = categoryStore();
  const {
    getBrands,
    brandsList,
  } = brandsStore();
  const {
    getSizes,
    sizesList,
  } = sizesStore();
  const {
    getColors,
    colorsList,
  } = colorsStore();

  useEffect(() => {
    // Al abrir el modal, cargar listas si están vacías
    if (isOpen) {
      if (!categoriesList || categoriesList.length === 0) getCategories();
      if (!brandsList || brandsList.length === 0) getBrands();
      if (!sizesList || sizesList.length === 0) getSizes();
      if (!colorsList || colorsList.length === 0) getColors();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen]);

  // Normalización de listas para el formulario
  const categorias = (categoriesList || []).map((c: any) => ({
    id: Number(c.codigo_categoria) || 0,
    nombre: c.nombre,
  }));
  const marcas = (brandsList || []).map((m: any, idx: number) => ({
    id: Number(m.codigo_marcas) || idx + 1,
    nombre: m.nombre,
  }));
  const tallas = (sizesList || []).map((t: any, idx: number) => ({
    id: Number(t.id) || idx + 1,
    nombre: t.name || t.nombre,
  }));
  const colores = (colorsList || []).map((c: any, idx: number) => ({
    id: Number(c.id) || idx + 1,
    nombre: c.nombre,
    codigo_hex: c.codigo_color, // usar hex del store
  }));

  // Productos disponibles (si no se selecciona imagen)
  const { data: productosLocales = [] } = useLocalProducts();

  // Intento remoto (productos destacados) y fallback local controlado fuera del query
  const { data: productosRemotos = [] } = useQuery<any[]>({
    queryKey: ['productos_disponibles_remotos'],
    queryFn: async () => {
      try {
        const res: any = await productsApi.getFeatured(12);
        const apiData = res?.data || [];
        return Array.isArray(apiData) ? apiData : [];
      } catch {
        return [];
      }
    }
  });

  // Combinar: si hay remotos, usarlos; si no, usar locales (que se actualizan de su propio hook)
  const productosDisponibles = (Array.isArray(productosRemotos) && productosRemotos.length > 0)
    ? productosRemotos
    : (productosLocales || []);

  useEffect(() => {
    if (product && mode === 'edit') {
      setFormData(product);
      setImagePreview(product.imagen_url || '');
    }
  }, [product, mode]);

  const validateStep = (step: number): boolean => {
    const newErrors: Record<string, string> = {};

    if (step === 1) {
      if (!formData.nombre.trim()) newErrors.nombre = 'El nombre es requerido';
    }

    if (step === 2) {
      if (formData.codigo_categoria === 0) newErrors.codigo_categoria = 'Seleccione una categoría';
      if (formData.codigo_marca === 0) newErrors.codigo_marca = 'Seleccione una marca';
      if (!formData.codigo_talla || formData.codigo_talla === 0) newErrors.codigo_talla = 'Seleccione una talla';
      if (!formData.codigo_color || formData.codigo_color === 0) newErrors.codigo_color = 'Seleccione un color';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (field: keyof IProductsModel, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      // Autocompletar nombre desde el nombre del archivo seleccionado
      const rawName = file.name.replace(/\.[^.]+$/, '');
      const friendlyName = rawName
        .replace(/[\-_]+/g, ' ')
        .replace(/\s+/g, ' ')
        .trim()
        .replace(/\b\w/g, (c) => c.toUpperCase());
      if (friendlyName) {
        handleInputChange('nombre', friendlyName);
      }

      const reader = new FileReader();
      reader.onload = (e) => {
        const result = e.target?.result as string;
        setImagePreview(result);
        handleInputChange('imagen_url', result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleMultiImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files ? Array.from(event.target.files) : [];
    if (!files.length) return;
    const readers = files.map(file => {
      return new Promise<string>((resolve) => {
        const r = new FileReader();
        r.onload = (e) => resolve((e.target?.result as string) || '');
        r.readAsDataURL(file);
      });
    });
    Promise.all(readers).then(images => {
      const merged = [...(formData.imagenes || []), ...images.filter(Boolean)];
      handleInputChange('imagenes', merged);
    });
  };

  const handleNext = () => {
    if (validateStep(currentStep)) {
      setCurrentStep(prev => Math.min(prev + 1, 2));
    }
  };

  const handlePrevious = () => {
    setCurrentStep(prev => Math.max(prev - 1, 1));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateStep(currentStep)) {
      onSubmit(formData);
      onClose();
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/20 backdrop-blur-sm flex items-start justify-center z-50 p-4 pt-8 overflow-y-auto">
      <div className="bg-white/95 dark:bg-slate-800/95 backdrop-blur-xl rounded-2xl shadow-2xl border border-white/20 w-full max-w-4xl max-h-[85vh] overflow-hidden my-4">
        {/* Header */}
        <div className="bg-gradient-to-r from-purple-600 to-blue-600 p-6 text-white">
          <div className="flex justify-between items-center">
            <div>
              <h2 className="text-2xl font-bold">
                {mode === 'create' ? 'Crear Producto' : 'Editar Producto'}
              </h2>
              <p className="text-white/80 mt-1">
                Paso {currentStep} de 2 - {
                  currentStep === 1 ? 'Información del Producto' :
                  'Categorización y Variantes'
                }
              </p>
            </div>
            <button
              onClick={onClose}
              className="text-white hover:text-red-300 transition-colors"
            >
              <Icon icon="tabler:x" width="24" height="24" />
            </button>
          </div>
          
          {/* Progress Bar */}
          <div className="mt-4 bg-white/20 rounded-full h-2">
            <div 
              className="bg-white rounded-full h-2 transition-all duration-300"
              style={{ width: `${(currentStep / 2) * 100}%` }}
            />
          </div>
        </div>

        <form onSubmit={handleSubmit} className="p-6 overflow-y-auto max-h-[calc(90vh-200px)]">
          {/* Paso 1: Nombre e Imagen */}
          {currentStep === 1 && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 gap-6">
                <div>
                  <label className="block text-[var(--color-100)] font-medium mb-2">Nombre del Producto *</label>
                  <input
                    type="text"
                    value={formData.nombre}
                    onChange={(e) => handleInputChange('nombre', e.target.value)}
                    className={`w-full px-4 py-3 bg-[var(--negro-450)] border rounded-lg text-[var(--color-100)] focus:outline-none focus:ring-2 focus:ring-[var(--color-300)] ${errors.nombre ? 'border-red-500' : 'border-[var(--negro-300)]'}`}
                    placeholder="Ej: Camiseta Polo Clásica"
                  />
                  {errors.nombre && <p className="text-red-400 text-sm mt-1">{errors.nombre}</p>}
                </div>

                {/* Imagen del Producto */}
                <div>
                  <label className="block text-[var(--color-100)] font-medium mb-2">Imagen del Producto</label>
                  <div className="border-2 border-dashed border-[var(--negro-300)] rounded-lg p-6 text-center">
                    {imagePreview ? (
                      <div className="relative">
                        <img src={imagePreview} alt="Preview" className="mx-auto max-h-48 rounded-lg" />
                        <button
                          type="button"
                          onClick={() => { setImagePreview(''); handleInputChange('imagen_url', ''); }}
                          className="absolute top-2 right-2 bg-red-500 text-white rounded-full p-1 hover:bg-red-600"
                        >
                          <Icon icon="tabler:x" width="16" height="16" />
                        </button>
                      </div>
                    ) : (
                      <div>
                        <Icon icon="tabler:cloud-upload" width="48" height="48" className="mx-auto text-[var(--color-300)] mb-4" />
                        <p className="text-[var(--color-100)] mb-2">Arrastra una imagen aquí o</p>
                        <button
                          type="button"
                          onClick={() => fileInputRef.current?.click()}
                          className="bg-[var(--color-300)] text-white px-4 py-2 rounded-lg hover:bg-[var(--color-400)] transition-colors"
                        >
                          Seleccionar archivo
                        </button>
                      </div>
                    )}
                    <input ref={fileInputRef} type="file" accept="image/*" multiple onChange={(e) => { handleImageUpload(e); handleMultiImageUpload(e); }} className="hidden" />
                  </div>
                </div>

                {/* Ventas ya creadas: seleccionar imagen para autocompletar nombre e imagen */}
                {!imagePreview && productosDisponibles && productosDisponibles.length > 0 && (
                  <div>
                    <h3 className="text-[var(--color-100)] font-medium mb-1">Ventas ya creadas</h3>
                    <p className="text-sm text-[var(--color-200)] mb-3">Haz clic en una imagen para ponerla arriba y autocompletar el nombre.</p>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                      {productosDisponibles.map((p: any) => (
                        <div key={p.codigo_producto || p.id} className="bg-[var(--negro-450)] border border-[var(--negro-300)] rounded-lg overflow-hidden">
                          <div
                            className="h-28 bg-[var(--negro-400)] flex items-center justify-center cursor-pointer"
                            onClick={() => {
                              handleInputChange('nombre', p.nombre);
                              const imgSel = p.imagen_url || p.imagen_principal || (p.imagenes && p.imagenes[0]) || '';
                              if (imgSel) {
                                setImagePreview(imgSel);
                                handleInputChange('imagen_url', imgSel);
                              }
                            }}
                          >
                            {p.imagen_url || p.imagen_principal || (p.imagenes && p.imagenes[0]) ? (
                              <img
                                src={p.imagen_url || p.imagen_principal || p.imagenes[0]}
                                alt={p.nombre}
                                className="w-full h-full object-cover"
                              />
                            ) : (
                              <Icon icon="tabler:photo" className="text-[var(--color-300)]" width="32" height="32" />
                            )}
                          </div>
                          <div className="p-3 flex items-center justify-between">
                            <span className="text-[var(--color-100)] text-sm truncate" title={p.nombre}>{p.nombre}</span>
                            <button
                              type="button"
                              className="text-xs px-2 py-1 bg-[var(--color-300)] text-white rounded hover:bg-[var(--color-400)]"
                              onClick={() => {
                                handleInputChange('nombre', p.nombre);
                                const imgSel = p.imagen_url || p.imagen_principal || (p.imagenes && p.imagenes[0]) || '';
                                if (imgSel) {
                                  setImagePreview(imgSel);
                                  handleInputChange('imagen_url', imgSel);
                                }
                              }}
                            >
                              Usar
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Step 2: Inventario y Categorización */}
          {currentStep === 2 && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                <div>
                  <label className="block text-[var(--color-100)] font-medium mb-2">
                    Categoría *
                  </label>
                  <select
                    value={formData.codigo_categoria}
                    onChange={(e) => handleInputChange('codigo_categoria', parseInt(e.target.value))}
                    className={`w-full px-4 py-3 bg-[var(--negro-450)] border rounded-lg text-[var(--color-100)] focus:outline-none focus:ring-2 focus:ring-[var(--color-300)] ${
                      errors.codigo_categoria ? 'border-red-500' : 'border-[var(--negro-300)]'
                    }`}
                  >
            <option value={0}>Seleccionar categoría</option>
            {categorias.map((c: any) => (
              <option key={c.id} value={c.id}>{c.nombre}</option>
            ))}
                  </select>
                  {errors.codigo_categoria && <p className="text-red-400 text-sm mt-1">{errors.codigo_categoria}</p>}
                </div>

                <div>
                  <label className="block text-[var(--color-100)] font-medium mb-2">
                    Marca *
                  </label>
                  <select
                    value={formData.codigo_marca}
                    onChange={(e) => handleInputChange('codigo_marca', parseInt(e.target.value))}
                    className={`w-full px-4 py-3 bg-[var(--negro-450)] border rounded-lg text-[var(--color-100)] focus:outline-none focus:ring-2 focus:ring-[var(--color-300)] ${
                      errors.codigo_marca ? 'border-red-500' : 'border-[var(--negro-300)]'
                    }`}
                  >
            <option value={0}>Seleccionar marca</option>
            {marcas.map((m: any) => (
              <option key={m.id} value={m.id}>{m.nombre}</option>
            ))}
                  </select>
                  {errors.codigo_marca && <p className="text-red-400 text-sm mt-1">{errors.codigo_marca}</p>}
                </div>

                <div>
                  <label className="block text-[var(--color-100)] font-medium mb-2">
                    Tipo de Venta
                  </label>
                  <select
                    value={formData.tipo_venta || 'detalle'}
                    onChange={(e) => handleInputChange('tipo_venta', e.target.value as 'detalle' | 'mayorista')}
                    className="w-full px-4 py-3 bg-[var(--negro-450)] border border-[var(--negro-300)] rounded-lg text-[var(--color-100)] focus:outline-none focus:ring-2 focus:ring-[var(--color-300)]"
                  >
                    <option value="detalle">Detalle</option>
                    <option value="mayorista">Mayorista</option>
                  </select>
                  <div className="mt-3 flex items-center gap-4">
                    <div className="text-[var(--color-100)]">Vista previa:</div>
                    <div className="w-24 h-24 rounded-lg border border-[var(--negro-300)] overflow-hidden bg-[var(--negro-450)] flex items-center justify-center">
                      {(() => {
                        const imgDet = formData.imagenes?.[0] || imagePreview;
                        const imgMay = formData.imagenes?.[1] || imagePreview;
                        const src = (formData.tipo_venta || 'detalle') === 'detalle' ? imgDet : imgMay;
                        return src ? (
                          <img src={src} alt="Vista venta" className="w-full h-full object-cover" />
                        ) : (
                          <Icon icon="tabler:photo" className="text-[var(--color-300)]" width="32" height="32" />
                        );
                      })()}
                    </div>
                  </div>
                </div>

                

                <div>
                  <label className="block text-[var(--color-100)] font-medium mb-2">
                    Talla *
                  </label>
                  <select
                    value={formData.codigo_talla || 0}
                    onChange={(e) => handleInputChange('codigo_talla', parseInt(e.target.value))}
                    className={`w-full px-4 py-3 bg-[var(--negro-450)] border rounded-lg text-[var(--color-100)] focus:outline-none focus:ring-2 focus:ring-[var(--color-300)] ${
                      errors.codigo_talla ? 'border-red-500' : 'border-[var(--negro-300)]'
                    }`}
                  >
            <option value={0}>Seleccionar talla</option>
            {tallas.map((t: any) => (
              <option key={t.id} value={t.id}>{t.nombre}</option>
            ))}
                  </select>
                  {errors.codigo_talla && <p className="text-red-400 text-sm mt-1">{errors.codigo_talla}</p>}
                </div>

                <div>
                  <label className="block text-[var(--color-100)] font-medium mb-2">
                    Color *
                  </label>
                  <div className="flex items-center gap-3">
                    <select
                      value={formData.codigo_color || 0}
                      onChange={(e) => handleInputChange('codigo_color', parseInt(e.target.value))}
                      className={`flex-1 px-4 py-3 bg-[var(--negro-450)] border rounded-lg text-[var(--color-100)] focus:outline-none focus:ring-2 focus:ring-[var(--color-300)] ${
                        errors.codigo_color ? 'border-red-500' : 'border-[var(--negro-300)]'
                      }`}
                    >
            <option value={0}>Seleccionar color</option>
            {colores.map((c: any) => (
              <option key={c.id} value={c.id}>{c.nombre}</option>
            ))}
                    </select>
                    <div
                      className="w-10 h-10 rounded-lg border border-[var(--negro-300)]"
                      style={{
                        backgroundColor: (() => {
                          const cSel = colores.find((c: any) => Number(c.id) === (formData.codigo_color || 0));
                          return cSel?.codigo_hex || '#000000';
                        })()
                      }}
                    />
                  </div>
                  {errors.codigo_color && <p className="text-red-400 text-sm mt-1">{errors.codigo_color}</p>}
                </div>

                
              </div>
            </div>
          )}

          

          {/* Navigation Buttons */}
          <div className="flex justify-between mt-8 pt-6 border-t border-[var(--negro-300)]">
            <div>
              {currentStep > 1 && (
                <button
                  type="button"
                  onClick={handlePrevious}
                  className="flex items-center space-x-2 px-6 py-3 bg-[var(--negro-450)] text-[var(--color-100)] rounded-lg hover:bg-[var(--negro-400)] transition-colors"
                >
                  <Icon icon="tabler:arrow-left" width="20" height="20" />
                  <span>Anterior</span>
                </button>
              )}
            </div>

            <div className="flex space-x-3">
              <button
                type="button"
                onClick={onClose}
                className="px-6 py-3 bg-[var(--negro-450)] text-[var(--color-100)] rounded-lg hover:bg-[var(--negro-400)] transition-colors"
              >
                Cancelar
              </button>
              
              {currentStep < 2 ? (
                <button
                  type="button"
                  onClick={handleNext}
                  className="flex items-center space-x-2 px-6 py-3 bg-[var(--color-300)] text-white rounded-lg hover:bg-[var(--color-400)] transition-colors"
                >
                  <span>Siguiente</span>
                  <Icon icon="tabler:arrow-right" width="20" height="20" />
                </button>
              ) : (
                <button
                  type="submit"
                  className="flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-[var(--color-300)] to-[var(--color-400)] text-white rounded-lg hover:from-[var(--color-400)] hover:to-[var(--color-500)] transition-all"
                >
                  <Icon icon="tabler:check" width="20" height="20" />
                  <span>{mode === 'create' ? 'Crear Producto' : 'Actualizar Producto'}</span>
                </button>
              )}
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ProductFormAdvanced;
