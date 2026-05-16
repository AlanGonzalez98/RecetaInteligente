import React, { useState, useEffect } from 'react';
import { Modal, Button, Form } from 'react-bootstrap';

const RecipeForm = ({ show, handleClose, onSave, editingRecipe }) => {
  const [formData, setFormData] = useState({
    nombre: '',
    categoria: '',
    tiempoPreparacion: '',
    ingredientes: '',
    instrucciones: '',
    imagen: ''
  });
  const [validated, setValidated] = useState(false);

  useEffect(() => {
    if (editingRecipe) {
      setFormData({
        ...editingRecipe,
        ingredientes: Array.isArray(editingRecipe.ingredientes) ? editingRecipe.ingredientes.join('\n') : editingRecipe.ingredientes,
        instrucciones: Array.isArray(editingRecipe.instrucciones) ? editingRecipe.instrucciones.join('\n') : editingRecipe.instrucciones
      });
    } else {
      setFormData({
        nombre: '',
        categoria: '',
        tiempoPreparacion: '',
        ingredientes: '',
        instrucciones: '',
        imagen: ''
      });
    }
    setValidated(false);
  }, [editingRecipe, show]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    if (form.checkValidity() === false) {
      e.stopPropagation();
      setValidated(true);
      return;
    }

    // Prepare data to save
    const recipeToSave = {
      ...formData,
      tiempoPreparacion: Number(formData.tiempoPreparacion),
      ingredientes: typeof formData.ingredientes === 'string' ? formData.ingredientes.split('\n').filter(i => i.trim() !== '') : formData.ingredientes,
      instrucciones: typeof formData.instrucciones === 'string' ? formData.instrucciones.split('\n').filter(i => i.trim() !== '') : formData.instrucciones
    };

    onSave(recipeToSave);
  };

  return (
    <Modal show={show} onHide={handleClose} size="lg" backdrop="static">
      <Modal.Header closeButton className="bg-primary-orange text-white">
        <Modal.Title>{editingRecipe ? 'Editar Receta' : 'Nueva Receta'}</Modal.Title>
      </Modal.Header>
      <Form noValidate validated={validated} onSubmit={handleSubmit}>
        <Modal.Body>
          <Form.Group className="mb-3" controlId="formNombre">
            <Form.Label>Nombre de la Comida *</Form.Label>
            <Form.Control
              required
              type="text"
              name="nombre"
              value={formData.nombre}
              onChange={handleChange}
              placeholder="Ej. Spaghetti a la Boloñesa"
            />
            <Form.Control.Feedback type="invalid">Por favor ingrese un nombre.</Form.Control.Feedback>
          </Form.Group>

          <div className="row">
            <Form.Group className="col-md-6 mb-3" controlId="formCategoria">
              <Form.Label>Categoría *</Form.Label>
              <Form.Select required name="categoria" value={formData.categoria} onChange={handleChange}>
                <option value="">Seleccione una categoría</option>
                <option value="Entrada">Entrada</option>
                <option value="Plato Principal">Plato Principal</option>
                <option value="Postre">Postre</option>
                <option value="Ensalada">Ensalada</option>
                <option value="Bebida">Bebida</option>
                <option value="Desayuno">Desayuno</option>
                <option value="Snack">Snack</option>
              </Form.Select>
              <Form.Control.Feedback type="invalid">Seleccione una categoría válida.</Form.Control.Feedback>
            </Form.Group>

            <Form.Group className="col-md-6 mb-3" controlId="formTiempo">
              <Form.Label>Tiempo de Preparación (minutos) *</Form.Label>
              <Form.Control
                required
                type="number"
                min="1"
                name="tiempoPreparacion"
                value={formData.tiempoPreparacion}
                onChange={handleChange}
                placeholder="Ej. 45"
              />
              <Form.Control.Feedback type="invalid">Ingrese un tiempo válido mayor a 0.</Form.Control.Feedback>
            </Form.Group>
          </div>

          <Form.Group className="mb-3" controlId="formIngredientes">
            <Form.Label>Ingredientes (uno por línea) *</Form.Label>
            <Form.Control
              required
              as="textarea"
              rows={3}
              name="ingredientes"
              value={formData.ingredientes}
              onChange={handleChange}
              placeholder="Ej. 200g de pasta&#10;1 taza de salsa de tomate"
            />
            <Form.Control.Feedback type="invalid">Los ingredientes son obligatorios.</Form.Control.Feedback>
          </Form.Group>

          <Form.Group className="mb-3" controlId="formInstrucciones">
            <Form.Label>Instrucciones (uno por línea) *</Form.Label>
            <Form.Control
              required
              as="textarea"
              rows={4}
              name="instrucciones"
              value={formData.instrucciones}
              onChange={handleChange}
              placeholder="Ej. Hervir el agua.&#10;Agregar la pasta y cocinar por 10 minutos."
            />
            <Form.Control.Feedback type="invalid">Las instrucciones son obligatorias.</Form.Control.Feedback>
          </Form.Group>

          <Form.Group className="mb-3" controlId="formImagen">
            <Form.Label>URL de la Imagen (Opcional)</Form.Label>
            <Form.Control
              type="url"
              name="imagen"
              value={formData.imagen}
              onChange={handleChange}
              placeholder="https://ejemplo.com/imagen.jpg"
            />
          </Form.Group>

        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleClose}>
            Cancelar
          </Button>
          <Button variant="orange" type="submit">
            {editingRecipe ? 'Guardar Cambios' : 'Crear Receta'}
          </Button>
        </Modal.Footer>
      </Form>
    </Modal>
  );
};

export default RecipeForm;
