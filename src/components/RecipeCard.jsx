import React from 'react';
import { Card, Badge, Button } from 'react-bootstrap';
import { FaClock, FaEdit, FaTrashAlt } from 'react-icons/fa';

const RecipeCard = ({ recipe, onEdit, onDelete }) => {
  return (
    <Card className="recipe-card h-100">
      <Card.Img 
        variant="top" 
        src={recipe.imagen || 'https://via.placeholder.com/400x300?text=Sin+Imagen'} 
        alt={recipe.nombre} 
      />
      <Card.Body className="d-flex flex-column">
        <div className="d-flex justify-content-between align-items-start mb-2">
          <Card.Title className="fw-bold mb-0">{recipe.nombre}</Card.Title>
          <Badge className="badge-category">{recipe.categoria}</Badge>
        </div>
        
        <div className="text-muted mb-3 d-flex align-items-center gap-1">
          <FaClock /> <span>{recipe.tiempoPreparacion} min</span>
        </div>

        <Card.Text className="flex-grow-1">
          <strong>Ingredientes principales:</strong><br />
          {Array.isArray(recipe.ingredientes) 
            ? recipe.ingredientes.slice(0, 3).join(', ') + (recipe.ingredientes.length > 3 ? '...' : '')
            : recipe.ingredientes.substring(0, 60) + '...'}
        </Card.Text>

        <div className="d-flex gap-2 mt-3">
          <Button variant="outline-orange" className="flex-grow-1 d-flex justify-content-center align-items-center gap-2" onClick={() => onEdit(recipe)}>
            <FaEdit /> Editar
          </Button>
          <Button variant="outline-danger" className="d-flex justify-content-center align-items-center gap-2" onClick={() => onDelete(recipe)}>
            <FaTrashAlt />
          </Button>
        </div>
      </Card.Body>
    </Card>
  );
};

export default RecipeCard;
