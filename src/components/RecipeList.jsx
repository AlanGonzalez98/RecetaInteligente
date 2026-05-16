import React, { useState, useEffect, useMemo } from 'react';
import { Container, Row, Col, Form, Button, Spinner, Alert } from 'react-bootstrap';
import { FaPlus, FaSearch, FaFilter } from 'react-icons/fa';
import RecipeCard from './RecipeCard';
import RecipeForm from './RecipeForm';
import ConfirmModal from './ConfirmModal';

const API_URL = 'https://dummyjson.com/recipes?limit=12';
const LOCAL_STORAGE_KEY = 'gastronomic_recipes';

const RecipeList = () => {
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Search and Filter states
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('');

  // Modal states
  const [showFormModal, setShowFormModal] = useState(false);
  const [editingRecipe, setEditingRecipe] = useState(null);
  
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [recipeToDelete, setRecipeToDelete] = useState(null);

  useEffect(() => {
    const fetchRecipes = async () => {
      try {
        setLoading(true);
        const storedRecipes = localStorage.getItem(LOCAL_STORAGE_KEY);
        
        if (storedRecipes) {
          setRecipes(JSON.parse(storedRecipes));
        } else {
          // Fetch from API if not in LocalStorage
          const response = await fetch(API_URL);
          if (!response.ok) {
            throw new Error('Error al cargar las recetas de la API');
          }
          const data = await response.json();
          
          // Map API data to our expected Spanish format
          const mappedRecipes = data.recipes.map(r => ({
            id: r.id.toString(),
            nombre: r.name,
            ingredientes: r.ingredients,
            instrucciones: r.instructions,
            tiempoPreparacion: r.prepTimeMinutes,
            categoria: r.mealType && r.mealType.length > 0 ? r.mealType[0] : 'General',
            imagen: r.image
          }));
          
          setRecipes(mappedRecipes);
          localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(mappedRecipes));
        }
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchRecipes();
  }, []);

  // Sync state changes to LocalStorage
  useEffect(() => {
    if (!loading) {
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(recipes));
    }
  }, [recipes, loading]);

  const handleSaveRecipe = (recipeData) => {
    if (editingRecipe) {
      // Update
      setRecipes(prev => prev.map(r => r.id === editingRecipe.id ? { ...recipeData, id: r.id } : r));
    } else {
      // Create
      const newRecipe = {
        ...recipeData,
        id: Date.now().toString() // Generates unique ID
      };
      setRecipes(prev => [newRecipe, ...prev]);
    }
    setShowFormModal(false);
    setEditingRecipe(null);
  };

  const handleConfirmDelete = () => {
    if (recipeToDelete) {
      setRecipes(prev => prev.filter(r => r.id !== recipeToDelete.id));
      setShowConfirmModal(false);
      setRecipeToDelete(null);
    }
  };

  const openEditModal = (recipe) => {
    setEditingRecipe(recipe);
    setShowFormModal(true);
  };

  const openDeleteModal = (recipe) => {
    setRecipeToDelete(recipe);
    setShowConfirmModal(true);
  };

  const handleCloseForm = () => {
    setShowFormModal(false);
    setEditingRecipe(null);
  };

  // Derived state for filtering and searching
  const filteredRecipes = useMemo(() => {
    return recipes.filter(recipe => {
      const matchSearch = recipe.nombre.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          (Array.isArray(recipe.ingredientes) 
                            ? recipe.ingredientes.join(' ').toLowerCase().includes(searchTerm.toLowerCase())
                            : recipe.ingredientes.toLowerCase().includes(searchTerm.toLowerCase()));
                            
      const matchCategory = categoryFilter === '' || recipe.categoria.toLowerCase() === categoryFilter.toLowerCase();
      
      return matchSearch && matchCategory;
    });
  }, [recipes, searchTerm, categoryFilter]);

  // Extract unique categories for the filter
  const uniqueCategories = useMemo(() => {
    const cats = new Set(recipes.map(r => r.categoria));
    return Array.from(cats).sort();
  }, [recipes]);

  if (loading) {
    return (
      <Container className="loading-container text-center mt-5">
        <Spinner animation="border" role="status" className="loading-spinner mb-3" />
        <h4 className="text-primary-orange">Cargando recetas deliciosas...</h4>
      </Container>
    );
  }

  return (
    <Container className="py-4">
      {error && (
        <Alert variant="danger" onClose={() => setError(null)} dismissible>
          {error}
        </Alert>
      )}

      {/* Header and Controls */}
      <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center mb-4 gap-3">
        <h2 className="fw-bold mb-0 text-dark">Catálogo de Comidas</h2>
        <Button 
          variant="orange" 
          size="lg" 
          className="d-flex align-items-center gap-2"
          onClick={() => setShowFormModal(true)}
        >
          <FaPlus /> Nueva Receta
        </Button>
      </div>

      {/* Search and Filters */}
      <Row className="mb-4">
        <Col md={8} className="mb-3 mb-md-0">
          <div className="position-relative">
            <FaSearch className="position-absolute top-50 translate-middle-y ms-3 text-muted" />
            <Form.Control
              type="text"
              placeholder="Buscar por nombre o ingrediente..."
              className="search-bar ps-5"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </Col>
        <Col md={4}>
          <div className="position-relative">
            <FaFilter className="position-absolute top-50 translate-middle-y ms-3 text-muted" z-index="10" />
            <Form.Select 
              className="search-bar ps-5"
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
            >
              <option value="">Todas las Categorías</option>
              {uniqueCategories.map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </Form.Select>
          </div>
        </Col>
      </Row>

      {/* Recipe Grid */}
      {filteredRecipes.length === 0 ? (
        <div className="text-center py-5">
          <h4 className="text-muted">No se encontraron recetas con esos criterios.</h4>
        </div>
      ) : (
        <Row xs={1} md={2} lg={3} className="g-4">
          {filteredRecipes.map(recipe => (
            <Col key={recipe.id}>
              <RecipeCard 
                recipe={recipe} 
                onEdit={openEditModal} 
                onDelete={openDeleteModal} 
              />
            </Col>
          ))}
        </Row>
      )}

      {/* Modals */}
      <RecipeForm 
        show={showFormModal} 
        handleClose={handleCloseForm} 
        onSave={handleSaveRecipe}
        editingRecipe={editingRecipe}
      />

      <ConfirmModal
        show={showConfirmModal}
        handleClose={() => setShowConfirmModal(false)}
        onConfirm={handleConfirmDelete}
        itemName={recipeToDelete?.nombre}
      />
    </Container>
  );
};

export default RecipeList;
