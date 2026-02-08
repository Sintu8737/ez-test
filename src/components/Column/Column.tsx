import React, { useState } from 'react';
import { useDroppable } from '@dnd-kit/core';
import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable';
import Card from '../Card/Card';
import './Column.css';

interface ColumnProps {
  id: string;
  title: string;
  cardIds: string[];
  cards: { id: string; title: string }[];
  onAddCard: (columnId: string, title: string) => void;
  onDeleteCard: (cardId: string) => void;
  onUpdateCard: (cardId: string, title: string) => void;
}

const Column: React.FC<ColumnProps> = ({
  id,
  title,
  cardIds,
  cards,
  onAddCard,
  onDeleteCard,
  onUpdateCard,
}) => {
  const [isAddingCard, setIsAddingCard] = useState(false);
  const [newCardTitle, setNewCardTitle] = useState('');

  const { setNodeRef, isOver } = useDroppable({
    id,
  });

  const handleAddCard = () => {
    if (newCardTitle.trim()) {
      onAddCard(id, newCardTitle.trim());
      setNewCardTitle('');
      setIsAddingCard(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleAddCard();
    } else if (e.key === 'Escape') {
      setIsAddingCard(false);
      setNewCardTitle('');
    }
  };

  const columnCards = cardIds.map(cardId => cards.find(card => card.id === cardId)).filter(Boolean);

  return (
    <div className={`column ${isOver ? 'drag-over' : ''}`}>
      <div className="column-header">
        <h3 className="column-title">{title}</h3>
        <span className="card-count">{cardIds.length}</span>
      </div>
      
      <div ref={setNodeRef} className="column-content">
        <SortableContext items={cardIds} strategy={verticalListSortingStrategy}>
          {columnCards.map((card) => (
            card && (
              <Card
                key={card.id}
                id={card.id}
                title={card.title}
                onDelete={onDeleteCard}
                onUpdate={onUpdateCard}
              />
            )
          ))}
        </SortableContext>
        
        {isAddingCard ? (
          <div className="add-card-form">
            <input
              type="text"
              value={newCardTitle}
              onChange={(e) => setNewCardTitle(e.target.value)}
              onBlur={handleAddCard}
              onKeyDown={handleKeyDown}
              className="add-card-input"
              placeholder="Enter card title..."
              autoFocus
            />
          </div>
        ) : (
          <button
            className="add-card-button"
            onClick={() => setIsAddingCard(true)}
          >
            + Add Card
          </button>
        )}
      </div>
    </div>
  );
};

export default Column;
