import { useState } from 'react';
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  DragEndEvent,
} from '@dnd-kit/core';
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
  useSortable,
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { Plus, Type, Image, Youtube } from 'lucide-react';
import ParagraphBlock from './blocks/ParagraphBlock';
import ImageBlock from './blocks/ImageBlock';
import YouTubeBlock from './blocks/YouTubeBlock';

export interface Block {
  id: string;
  type: 'paragraph' | 'image' | 'youtube';
  content: any;
}

interface BlockEditorProps {
  blocks: Block[];
  onChange: (blocks: Block[]) => void;
}

const SortableBlock = ({ block, onUpdate, onDelete }: any) => {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: block.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  };

  const dragHandleProps = { ...attributes, ...listeners };

  return (
    <div ref={setNodeRef} style={style}>
      {block.type === 'paragraph' && (
        <ParagraphBlock
          id={block.id}
          content={block.content}
          onChange={(content) => onUpdate(block.id, content)}
          onDelete={() => onDelete(block.id)}
          dragHandleProps={dragHandleProps}
        />
      )}
      {block.type === 'image' && (
        <ImageBlock
          images={block.content || []}
          onChange={(images) => onUpdate(block.id, images)}
          onDelete={() => onDelete(block.id)}
          dragHandleProps={dragHandleProps}
        />
      )}
      {block.type === 'youtube' && (
        <YouTubeBlock
          url={block.content || ''}
          onChange={(url) => onUpdate(block.id, url)}
          onDelete={() => onDelete(block.id)}
          dragHandleProps={dragHandleProps}
        />
      )}
    </div>
  );
};

const BlockEditor = ({ blocks, onChange }: BlockEditorProps) => {
  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;

    if (over && active.id !== over.id) {
      const oldIndex = blocks.findIndex((b) => b.id === active.id);
      const newIndex = blocks.findIndex((b) => b.id === over.id);
      onChange(arrayMove(blocks, oldIndex, newIndex));
    }
  };

  const addBlock = (type: Block['type']) => {
    const newBlock: Block = {
      id: `block-${Date.now()}-${Math.random().toString(36).substring(7)}`,
      type,
      content: type === 'paragraph' ? '<p></p>' : type === 'image' ? [] : '',
    };
    onChange([...blocks, newBlock]);
  };

  const updateBlock = (id: string, content: any) => {
    onChange(
      blocks.map((block) =>
        block.id === id ? { ...block, content } : block
      )
    );
  };

  const deleteBlock = (id: string) => {
    if (confirm('Are you sure you want to delete this block?')) {
      onChange(blocks.filter((block) => block.id !== id));
    }
  };

  return (
    <div className="space-y-4">
      {/* Toolbar */}
      <div className="bg-white rounded-lg border border-gray-200 p-4">
        <div className="flex items-center gap-2 mb-2">
          <Plus className="w-5 h-5 text-gray-600" />
          <span className="text-sm font-medium text-gray-700">Add Block</span>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => addBlock('paragraph')}
            className="flex items-center gap-2 px-4 py-2 bg-primary-50 text-primary-700 rounded-lg hover:bg-primary-100 transition-colors font-medium"
          >
            <Type className="w-4 h-4" />
            Paragraph
          </button>
          <button
            type="button"
            onClick={() => addBlock('image')}
            className="flex items-center gap-2 px-4 py-2 bg-blue-50 text-blue-700 rounded-lg hover:bg-blue-100 transition-colors font-medium"
          >
            <Image className="w-4 h-4" />
            Image Gallery
          </button>
          <button
            type="button"
            onClick={() => addBlock('youtube')}
            className="flex items-center gap-2 px-4 py-2 bg-red-50 text-red-700 rounded-lg hover:bg-red-100 transition-colors font-medium"
          >
            <Youtube className="w-4 h-4" />
            YouTube
          </button>
        </div>
      </div>

      {/* Blocks */}
      {blocks.length === 0 ? (
        <div className="bg-gray-50 rounded-lg border-2 border-dashed border-gray-300 p-12 text-center">
          <Type className="w-12 h-12 text-gray-400 mx-auto mb-4" />
          <p className="text-gray-600 font-medium mb-2">No content blocks yet</p>
          <p className="text-sm text-gray-500">
            Click one of the buttons above to add your first content block
          </p>
        </div>
      ) : (
        <DndContext
          sensors={sensors}
          collisionDetection={closestCenter}
          onDragEnd={handleDragEnd}
        >
          <SortableContext
            items={blocks.map((b) => b.id)}
            strategy={verticalListSortingStrategy}
          >
            <div className="space-y-4">
              {blocks.map((block) => (
                <SortableBlock
                  key={block.id}
                  block={block}
                  onUpdate={updateBlock}
                  onDelete={deleteBlock}
                />
              ))}
            </div>
          </SortableContext>
        </DndContext>
      )}
    </div>
  );
};

export default BlockEditor;

