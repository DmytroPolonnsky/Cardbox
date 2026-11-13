import { Plus } from 'lucide-react';

interface CreateTopicProps {
  onClick: () => void;
}

export const CreateTopicCard = ({ onClick }: CreateTopicProps) => {
  return (
    <button
      className="group flex flex-col items-center justify-center gap-2 min-h-45 rounded-2xl cursor-pointer
      border-2 border-dashed border-border-create-card bg-surface-2 p-5 transition-all duration-150 ease-out
      hover:-translate-y-0.5 hover:border-solid hover:border-primary hover:bg-primary-soft"
      onClick={onClick}
    >
      <Plus
        className="h-7 w-7 text-primary sm:h-8 sm:w-8 transition-all duration-200 ease-out group-hover:scale-110 group-hover:text-primary-hover"
        strokeWidth={2}
      />
      <span className="text-sm font-medium text-muted transition-colors duration-200 ease-out group-hover:text-text">
        New topic
      </span>
    </button>
  );
};
