import React, { useState } from 'react';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import './Card.css';

interface CardProps {
  id: string;
  title: string;
  onDelete: (id: string) => void;
  onUpdate: (id: string, title: string) => void;
}

const Card: React.FC<CardProps> = ({ id, title, onDelete, onUpdate }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(title);
  
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging: dndIsDragging,
  } = useSortable({ id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  const handleDoubleClick = () => {
    setIsEditing(true);
    setEditTitle(title);
  };

  const handleSave = () => {
    if (editTitle.trim()) {
      onUpdate(id, editTitle.trim());
      setIsEditing(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSave();
    } else if (e.key === 'Escape') {
      setIsEditing(false);
      setEditTitle(title);
    }
  };

  const handleDelete = () => {
    onDelete(id);
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`card ${dndIsDragging ? 'dragging' : ''}`}
      {...attributes}
      {...listeners}
      onDoubleClick={handleDoubleClick}
    >
      <div className="card-content">
        {isEditing ? (
          <input
            type="text"
            value={editTitle}
            onChange={(e) => setEditTitle(e.target.value)}
            onBlur={handleSave}
            onKeyDown={handleKeyDown}
            className="card-input"
            autoFocus
          />
        ) : (
          <span className="card-title">{title}</span>
        )}
      </div>
      <button
        className="delete-button"
        onClick={handleDelete}
        aria-label="Delete card"
      >
        🗑️
      </button>
    </div>
  );
};

export default Card;
